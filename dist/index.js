// @__NO_SIDE_EFFECTS__
function vi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const me = {}, tn = [], Bt = () => {
}, $o = () => !1, vs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ys = (e) => e.startsWith("onUpdate:"), tt = Object.assign, jo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Aa = Object.prototype.hasOwnProperty, ae = (e, t) => Aa.call(e, t), W = Array.isArray, nn = (e) => jn(e) === "[object Map]", un = (e) => jn(e) === "[object Set]", Di = (e) => jn(e) === "[object Date]", re = (e) => typeof e == "function", Te = (e) => typeof e == "string", ut = (e) => typeof e == "symbol", he = (e) => e !== null && typeof e == "object", Go = (e) => (he(e) || re(e)) && re(e.then) && re(e.catch), Do = Object.prototype.toString, jn = (e) => Do.call(e), Ia = (e) => jn(e).slice(8, -1), Fo = (e) => jn(e) === "[object Object]", yi = (e) => Te(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Tn = /* @__PURE__ */ vi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), bs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Ca = /-\w/g, Ze = bs(
  (e) => e.replace(Ca, (t) => t.slice(1).toUpperCase())
), Ma = /\B([A-Z])/g, Wt = bs(
  (e) => e.replace(Ma, "-$1").toLowerCase()
), Uo = bs((e) => e.charAt(0).toUpperCase() + e.slice(1)), Vs = bs(
  (e) => e ? `on${Uo(e)}` : ""
), lt = (e, t) => !Object.is(e, t), ss = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Bo = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, xs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Fi;
const Ts = () => Fi || (Fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function bi(e) {
  if (W(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = Te(s) ? Va(s) : bi(s);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (Te(e) || he(e))
    return e;
}
const Pa = /;(?![^(]*\))/g, Na = /:([^]+)/, Ra = /\/\*[^]*?\*\//g;
function Va(e) {
  const t = {};
  return e.replace(Ra, "").split(Pa).forEach((n) => {
    if (n) {
      const s = n.split(Na);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function ot(e) {
  let t = "";
  if (Te(e))
    t = e;
  else if (W(e))
    for (let n = 0; n < e.length; n++) {
      const s = ot(e[n]);
      s && (t += s + " ");
    }
  else if (he(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const ka = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Oa = /* @__PURE__ */ vi(ka);
function Ho(e) {
  return !!e || e === "";
}
function La(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = Vt(e[s], t[s]);
  return n;
}
function Vt(e, t) {
  if (e === t) return !0;
  let n = Di(e), s = Di(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = ut(e), s = ut(t), n || s)
    return e === t;
  if (n = W(e), s = W(t), n || s)
    return n && s ? La(e, t) : !1;
  if (n = he(e), s = he(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, o = Object.keys(t).length;
    if (i !== o)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), l = t.hasOwnProperty(r);
      if (a && !l || !a && l || !Vt(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function xi(e, t) {
  return e.findIndex((n) => Vt(n, t));
}
const Ko = (e) => !!(e && e.__v_isRef === !0), B = (e) => Te(e) ? e : e == null ? "" : W(e) || he(e) && (e.toString === Do || !re(e.toString)) ? Ko(e) ? B(e.value) : JSON.stringify(e, zo, 2) : String(e), zo = (e, t) => Ko(t) ? zo(e, t.value) : nn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], o) => (n[ks(s, o) + " =>"] = i, n),
    {}
  )
} : un(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ks(n))
} : ut(t) ? ks(t) : he(t) && !W(t) && !Fo(t) ? String(t) : t, ks = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ut(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Se;
class $a {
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
function ja() {
  return Se;
}
let ue;
const Os = /* @__PURE__ */ new WeakSet();
class Wo {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Se && (Se.active ? Se.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Os.has(this) && (Os.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Xo(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ui(this), Yo(this);
    const t = ue, n = Qe;
    ue = this, Qe = !0;
    try {
      return this.fn();
    } finally {
      Zo(this), ue = t, Qe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        wi(t);
      this.deps = this.depsTail = void 0, Ui(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Os.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ti(this) && this.run();
  }
  get dirty() {
    return ti(this);
  }
}
let Jo = 0, En, wn;
function Xo(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = wn, wn = e;
    return;
  }
  e.next = En, En = e;
}
function Ti() {
  Jo++;
}
function Ei() {
  if (--Jo > 0)
    return;
  if (wn) {
    let t = wn;
    for (wn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; En; ) {
    let t = En;
    for (En = void 0; t; ) {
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
function Yo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Zo(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), wi(s), Ga(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function ti(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Qo(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Qo(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Mn) || (e.globalVersion = Mn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ti(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ue, s = Qe;
  ue = e, Qe = !0;
  try {
    Yo(e);
    const i = e.fn(e._value);
    (t.version === 0 || lt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ue = n, Qe = s, Zo(e), e.flags &= -3;
  }
}
function wi(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      wi(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ga(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Qe = !0;
const qo = [];
function kt() {
  qo.push(Qe), Qe = !1;
}
function Ot() {
  const e = qo.pop();
  Qe = e === void 0 ? !0 : e;
}
function Ui(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = n;
    }
  }
}
let Mn = 0;
class Da {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Si {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Qe || ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ue)
      n = this.activeLink = new Da(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, er(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ue.depsTail, n.nextDep = void 0, ue.depsTail.nextDep = n, ue.depsTail = n, ue.deps === n && (ue.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Mn++, this.notify(t);
  }
  notify(t) {
    Ti();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ei();
    }
  }
}
function er(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        er(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ni = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ Symbol(
  ""
), si = /* @__PURE__ */ Symbol(
  ""
), Pn = /* @__PURE__ */ Symbol(
  ""
);
function Ie(e, t, n) {
  if (Qe && ue) {
    let s = ni.get(e);
    s || ni.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Si()), i.map = s, i.key = n), i.track();
  }
}
function yt(e, t, n, s, i, o) {
  const r = ni.get(e);
  if (!r) {
    Mn++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (Ti(), t === "clear")
    r.forEach(a);
  else {
    const l = W(e), f = l && yi(n);
    if (l && n === "length") {
      const d = Number(s);
      r.forEach((g, y) => {
        (y === "length" || y === Pn || !ut(y) && y >= d) && a(g);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), f && a(r.get(Pn)), t) {
        case "add":
          l ? f && a(r.get("length")) : (a(r.get(Ht)), nn(e) && a(r.get(si)));
          break;
        case "delete":
          l || (a(r.get(Ht)), nn(e) && a(r.get(si)));
          break;
        case "set":
          nn(e) && a(r.get(Ht));
          break;
      }
  }
  Ei();
}
function Xt(e) {
  const t = /* @__PURE__ */ ie(e);
  return t === e ? t : (Ie(t, "iterate", Pn), /* @__PURE__ */ Xe(e) ? t : t.map(qe));
}
function Es(e) {
  return Ie(e = /* @__PURE__ */ ie(e), "iterate", Pn), e;
}
function rt(e, t) {
  return /* @__PURE__ */ St(e) ? an(/* @__PURE__ */ Kt(e) ? qe(t) : t) : qe(t);
}
const Fa = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ls(this, Symbol.iterator, (e) => rt(this, e));
  },
  concat(...e) {
    return Xt(this).concat(
      ...e.map((t) => W(t) ? Xt(t) : t)
    );
  },
  entries() {
    return Ls(this, "entries", (e) => (e[1] = rt(this, e[1]), e));
  },
  every(e, t) {
    return pt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return pt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => rt(this, s)),
      arguments
    );
  },
  find(e, t) {
    return pt(
      this,
      "find",
      e,
      t,
      (n) => rt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return pt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return pt(
      this,
      "findLast",
      e,
      t,
      (n) => rt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return pt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return pt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return $s(this, "includes", e);
  },
  indexOf(...e) {
    return $s(this, "indexOf", e);
  },
  join(e) {
    return Xt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return $s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return pt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hn(this, "pop");
  },
  push(...e) {
    return hn(this, "push", e);
  },
  reduce(e, ...t) {
    return Bi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Bi(this, "reduceRight", e, t);
  },
  shift() {
    return hn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return pt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hn(this, "splice", e);
  },
  toReversed() {
    return Xt(this).toReversed();
  },
  toSorted(e) {
    return Xt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Xt(this).toSpliced(...e);
  },
  unshift(...e) {
    return hn(this, "unshift", e);
  },
  values() {
    return Ls(this, "values", (e) => rt(this, e));
  }
};
function Ls(e, t, n) {
  const s = Es(e), i = s[t]();
  return s !== e && !/* @__PURE__ */ Xe(e) && (i._next = i.next, i.next = () => {
    const o = i._next();
    return o.done || (o.value = n(o.value)), o;
  }), i;
}
const Ua = Array.prototype;
function pt(e, t, n, s, i, o) {
  const r = Es(e), a = r !== e && !/* @__PURE__ */ Xe(e), l = r[t];
  if (l !== Ua[t]) {
    const g = l.apply(e, o);
    return a ? qe(g) : g;
  }
  let f = n;
  r !== e && (a ? f = function(g, y) {
    return n.call(this, rt(e, g), y, e);
  } : n.length > 2 && (f = function(g, y) {
    return n.call(this, g, y, e);
  }));
  const d = l.call(r, f, s);
  return a && i ? i(d) : d;
}
function Bi(e, t, n, s) {
  const i = Es(e), o = i !== e && !/* @__PURE__ */ Xe(e);
  let r = n, a = !1;
  i !== e && (o ? (a = s.length === 0, r = function(f, d, g) {
    return a && (a = !1, f = rt(e, f)), n.call(this, f, rt(e, d), g, e);
  }) : n.length > 3 && (r = function(f, d, g) {
    return n.call(this, f, d, g, e);
  }));
  const l = i[t](r, ...s);
  return a ? rt(e, l) : l;
}
function $s(e, t, n) {
  const s = /* @__PURE__ */ ie(e);
  Ie(s, "iterate", Pn);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Ci(n[0]) ? (n[0] = /* @__PURE__ */ ie(n[0]), s[t](...n)) : i;
}
function hn(e, t, n = []) {
  kt(), Ti();
  const s = (/* @__PURE__ */ ie(e))[t].apply(e, n);
  return Ei(), Ot(), s;
}
const Ba = /* @__PURE__ */ vi("__proto__,__v_isRef,__isVue"), tr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ut)
);
function Ha(e) {
  ut(e) || (e = String(e));
  const t = /* @__PURE__ */ ie(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class nr {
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
      return s === (i ? o ? el : rr : o ? or : ir).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = W(t);
    if (!i) {
      let l;
      if (r && (l = Fa[n]))
        return l;
      if (n === "hasOwnProperty")
        return Ha;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Re(t) ? t : s
    );
    if ((ut(n) ? tr.has(n) : Ba(n)) || (i || Ie(t, "get", n), o))
      return a;
    if (/* @__PURE__ */ Re(a)) {
      const l = r && yi(n) ? a : a.value;
      return i && he(l) ? /* @__PURE__ */ oi(l) : l;
    }
    return he(a) ? i ? /* @__PURE__ */ oi(a) : /* @__PURE__ */ qt(a) : a;
  }
}
class sr extends nr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let o = t[n];
    const r = W(t) && yi(n);
    if (!this._isShallow) {
      const f = /* @__PURE__ */ St(o);
      if (!/* @__PURE__ */ Xe(s) && !/* @__PURE__ */ St(s) && (o = /* @__PURE__ */ ie(o), s = /* @__PURE__ */ ie(s)), !r && /* @__PURE__ */ Re(o) && !/* @__PURE__ */ Re(s))
        return f || (o.value = s), !0;
    }
    const a = r ? Number(n) < t.length : ae(t, n), l = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Re(t) ? t : i
    );
    return t === /* @__PURE__ */ ie(i) && l && (a ? lt(s, o) && yt(t, "set", n, s) : yt(t, "add", n, s)), l;
  }
  deleteProperty(t, n) {
    const s = ae(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && yt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!ut(n) || !tr.has(n)) && Ie(t, "has", n), s;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      W(t) ? "length" : Ht
    ), Reflect.ownKeys(t);
  }
}
class Ka extends nr {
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
const za = /* @__PURE__ */ new sr(), Wa = /* @__PURE__ */ new Ka(), Ja = /* @__PURE__ */ new sr(!0);
const ii = (e) => e, Hn = (e) => Reflect.getPrototypeOf(e);
function Xa(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, o = /* @__PURE__ */ ie(i), r = nn(o), a = e === "entries" || e === Symbol.iterator && r, l = e === "keys" && r, f = i[e](...s), d = n ? ii : t ? an : qe;
    return !t && Ie(
      o,
      "iterate",
      l ? si : Ht
    ), tt(
      // inheriting all iterator properties
      Object.create(f),
      {
        // iterator protocol
        next() {
          const { value: g, done: y } = f.next();
          return y ? { value: g, done: y } : {
            value: a ? [d(g[0]), d(g[1])] : d(g),
            done: y
          };
        }
      }
    );
  };
}
function Kn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ya(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ ie(o), a = /* @__PURE__ */ ie(i);
      e || (lt(i, a) && Ie(r, "get", i), Ie(r, "get", a));
      const { has: l } = Hn(r), f = t ? ii : e ? an : qe;
      if (l.call(r, i))
        return f(o.get(i));
      if (l.call(r, a))
        return f(o.get(a));
      o !== r && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ie(/* @__PURE__ */ ie(i), "iterate", Ht), i.size;
    },
    has(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ ie(o), a = /* @__PURE__ */ ie(i);
      return e || (lt(i, a) && Ie(r, "has", i), Ie(r, "has", a)), i === a ? o.has(i) : o.has(i) || o.has(a);
    },
    forEach(i, o) {
      const r = this, a = r.__v_raw, l = /* @__PURE__ */ ie(a), f = t ? ii : e ? an : qe;
      return !e && Ie(l, "iterate", Ht), a.forEach((d, g) => i.call(o, f(d), f(g), r));
    }
  };
  return tt(
    n,
    e ? {
      add: Kn("add"),
      set: Kn("set"),
      delete: Kn("delete"),
      clear: Kn("clear")
    } : {
      add(i) {
        const o = /* @__PURE__ */ ie(this), r = Hn(o), a = /* @__PURE__ */ ie(i), l = !t && !/* @__PURE__ */ Xe(i) && !/* @__PURE__ */ St(i) ? a : i;
        return r.has.call(o, l) || lt(i, l) && r.has.call(o, i) || lt(a, l) && r.has.call(o, a) || (o.add(l), yt(o, "add", l, l)), this;
      },
      set(i, o) {
        !t && !/* @__PURE__ */ Xe(o) && !/* @__PURE__ */ St(o) && (o = /* @__PURE__ */ ie(o));
        const r = /* @__PURE__ */ ie(this), { has: a, get: l } = Hn(r);
        let f = a.call(r, i);
        f || (i = /* @__PURE__ */ ie(i), f = a.call(r, i));
        const d = l.call(r, i);
        return r.set(i, o), f ? lt(o, d) && yt(r, "set", i, o) : yt(r, "add", i, o), this;
      },
      delete(i) {
        const o = /* @__PURE__ */ ie(this), { has: r, get: a } = Hn(o);
        let l = r.call(o, i);
        l || (i = /* @__PURE__ */ ie(i), l = r.call(o, i)), a && a.call(o, i);
        const f = o.delete(i);
        return l && yt(o, "delete", i, void 0), f;
      },
      clear() {
        const i = /* @__PURE__ */ ie(this), o = i.size !== 0, r = i.clear();
        return o && yt(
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
    n[i] = Xa(i, e, t);
  }), n;
}
function Ai(e, t) {
  const n = Ya(e, t);
  return (s, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    ae(n, i) && i in s ? n : s,
    i,
    o
  );
}
const Za = {
  get: /* @__PURE__ */ Ai(!1, !1)
}, Qa = {
  get: /* @__PURE__ */ Ai(!1, !0)
}, qa = {
  get: /* @__PURE__ */ Ai(!0, !1)
};
const ir = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), el = /* @__PURE__ */ new WeakMap();
function tl(e) {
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
function qt(e) {
  return /* @__PURE__ */ St(e) ? e : Ii(
    e,
    !1,
    za,
    Za,
    ir
  );
}
// @__NO_SIDE_EFFECTS__
function nl(e) {
  return Ii(
    e,
    !1,
    Ja,
    Qa,
    or
  );
}
// @__NO_SIDE_EFFECTS__
function oi(e) {
  return Ii(
    e,
    !0,
    Wa,
    qa,
    rr
  );
}
function Ii(e, t, n, s, i) {
  if (!he(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const r = tl(Ia(e));
  if (r === 0)
    return e;
  const a = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
  return /* @__PURE__ */ St(e) ? /* @__PURE__ */ Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Xe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ci(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ie(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ie(t) : e;
}
function sl(e) {
  return !ae(e, "__v_skip") && Object.isExtensible(e) && Bo(e, "__v_skip", !0), e;
}
const qe = (e) => he(e) ? /* @__PURE__ */ qt(e) : e, an = (e) => he(e) ? /* @__PURE__ */ oi(e) : e;
// @__NO_SIDE_EFFECTS__
function Re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Ke(e) {
  return il(e, !1);
}
function il(e, t) {
  return /* @__PURE__ */ Re(e) ? e : new ol(e, t);
}
class ol {
  constructor(t, n) {
    this.dep = new Si(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ie(t), this._value = n ? t : qe(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Xe(t) || /* @__PURE__ */ St(t);
    t = s ? t : /* @__PURE__ */ ie(t), lt(t, n) && (this._rawValue = t, this._value = s ? t : qe(t), this.dep.trigger());
  }
}
function ht(e) {
  return /* @__PURE__ */ Re(e) ? e.value : e;
}
const rl = {
  get: (e, t, n) => t === "__v_raw" ? e : ht(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Re(i) && !/* @__PURE__ */ Re(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function ar(e) {
  return /* @__PURE__ */ Kt(e) ? e : new Proxy(e, rl);
}
class al {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Si(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Mn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return Xo(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Qo(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function ll(e, t, n = !1) {
  let s, i;
  return re(e) ? s = e : (s = e.get, i = e.set), new al(s, i, n);
}
const zn = {}, rs = /* @__PURE__ */ new WeakMap();
let Ut;
function cl(e, t = !1, n = Ut) {
  if (n) {
    let s = rs.get(n);
    s || rs.set(n, s = []), s.push(e);
  }
}
function ul(e, t, n = me) {
  const { immediate: s, deep: i, once: o, scheduler: r, augmentJob: a, call: l } = n, f = (V) => i ? V : /* @__PURE__ */ Xe(V) || i === !1 || i === 0 ? bt(V, 1) : bt(V);
  let d, g, y, E, R = !1, C = !1;
  if (/* @__PURE__ */ Re(e) ? (g = () => e.value, R = /* @__PURE__ */ Xe(e)) : /* @__PURE__ */ Kt(e) ? (g = () => f(e), R = !0) : W(e) ? (C = !0, R = e.some((V) => /* @__PURE__ */ Kt(V) || /* @__PURE__ */ Xe(V)), g = () => e.map((V) => {
    if (/* @__PURE__ */ Re(V))
      return V.value;
    if (/* @__PURE__ */ Kt(V))
      return f(V);
    if (re(V))
      return l ? l(V, 2) : V();
  })) : re(e) ? t ? g = l ? () => l(e, 2) : e : g = () => {
    if (y) {
      kt();
      try {
        y();
      } finally {
        Ot();
      }
    }
    const V = Ut;
    Ut = d;
    try {
      return l ? l(e, 3, [E]) : e(E);
    } finally {
      Ut = V;
    }
  } : g = Bt, t && i) {
    const V = g, X = i === !0 ? 1 / 0 : i;
    g = () => bt(V(), X);
  }
  const S = ja(), j = () => {
    d.stop(), S && S.active && jo(S.effects, d);
  };
  if (o && t) {
    const V = t;
    t = (...X) => {
      const Ae = V(...X);
      return j(), Ae;
    };
  }
  let J = C ? new Array(e.length).fill(zn) : zn;
  const ee = (V) => {
    if (!(!(d.flags & 1) || !d.dirty && !V))
      if (t) {
        const X = d.run();
        if (V || i || R || (C ? X.some((Ae, Me) => lt(Ae, J[Me])) : lt(X, J))) {
          y && y();
          const Ae = Ut;
          Ut = d;
          try {
            const Me = [
              X,
              // pass undefined as the old value when it's changed for the first time
              J === zn ? void 0 : C && J[0] === zn ? [] : J,
              E
            ];
            J = X, l ? l(t, 3, Me) : (
              // @ts-expect-error
              t(...Me)
            );
          } finally {
            Ut = Ae;
          }
        }
      } else
        d.run();
  };
  return a && a(ee), d = new Wo(g), d.scheduler = r ? () => r(ee, !1) : ee, E = (V) => cl(V, !1, d), y = d.onStop = () => {
    const V = rs.get(d);
    if (V) {
      if (l)
        l(V, 4);
      else
        for (const X of V) X();
      rs.delete(d);
    }
  }, t ? s ? ee(!0) : J = d.run() : r ? r(ee.bind(null, !0), !0) : d.run(), j.pause = d.pause.bind(d), j.resume = d.resume.bind(d), j.stop = j, j;
}
function bt(e, t = 1 / 0, n) {
  if (t <= 0 || !he(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Re(e))
    bt(e.value, t, n);
  else if (W(e))
    for (let s = 0; s < e.length; s++)
      bt(e[s], t, n);
  else if (un(e) || nn(e))
    e.forEach((s) => {
      bt(s, t, n);
    });
  else if (Fo(e)) {
    for (const s in e)
      bt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && bt(e[s], t, n);
  }
  return e;
}
function Gn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ws(i, t, n);
  }
}
function dt(e, t, n, s) {
  if (re(e)) {
    const i = Gn(e, t, n, s);
    return i && Go(i) && i.catch((o) => {
      ws(o, t, n);
    }), i;
  }
  if (W(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++)
      i.push(dt(e[o], t, n, s));
    return i;
  }
}
function ws(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || me;
  if (t) {
    let a = t.parent;
    const l = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const d = a.ec;
      if (d) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, l, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      kt(), Gn(o, null, 10, [
        e,
        l,
        f
      ]), Ot();
      return;
    }
  }
  dl(e, n, i, s, r);
}
function dl(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ne = [];
let it = -1;
const sn = [];
let Mt = null, Yt = 0;
const lr = /* @__PURE__ */ Promise.resolve();
let as = null;
function cr(e) {
  const t = as || lr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function fl(e) {
  let t = it + 1, n = Ne.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ne[s], o = Nn(i);
    o < e || o === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Mi(e) {
  if (!(e.flags & 1)) {
    const t = Nn(e), n = Ne[Ne.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Nn(n) ? Ne.push(e) : Ne.splice(fl(t), 0, e), e.flags |= 1, ur();
  }
}
function ur() {
  as || (as = lr.then(fr));
}
function pl(e) {
  if (!W(e))
    Mt && e.id === -1 ? Mt.splice(Yt + 1, 0, e) : e.flags & 1 || (sn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      sn.push(e[t]);
  ur();
}
function Hi(e, t, n = it + 1) {
  for (; n < Ne.length; n++) {
    const s = Ne[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Ne.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function dr(e) {
  if (sn.length) {
    const t = [...new Set(sn)].sort(
      (n, s) => Nn(n) - Nn(s)
    );
    if (sn.length = 0, Mt) {
      for (let n = 0; n < t.length; n++)
        Mt.push(t[n]);
      return;
    }
    for (Mt = t, Yt = 0; Yt < Mt.length; Yt++) {
      const n = Mt[Yt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Mt = null, Yt = 0;
  }
}
const Nn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function fr(e) {
  try {
    for (it = 0; it < Ne.length; it++) {
      const t = Ne[it];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Gn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; it < Ne.length; it++) {
      const t = Ne[it];
      t && (t.flags &= -2);
    }
    it = -1, Ne.length = 0, dr(), as = null, (Ne.length || sn.length) && fr();
  }
}
let Je = null, pr = null;
function ls(e) {
  const t = Je;
  return Je = e, pr = e && e.type.__scopeId || null, t;
}
function ml(e, t = Je, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Zi(-1);
    const o = ls(t), r = zt.length;
    let a;
    try {
      a = e(...i);
    } finally {
      for (let l = zt.length; l > r; l--) Pr();
      ls(o), s._d && Zi(1);
    }
    return a;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function F(e, t) {
  if (Je === null)
    return e;
  const n = Cs(Je), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, r, a, l = me] = t[i];
    o && (re(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && bt(r), s.push({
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
    l && (kt(), dt(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Ot());
  }
}
function hl(e, t, n = !1) {
  const s = nc();
  if (s || on) {
    let i = on ? on._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && re(t) ? t.call(s && s.proxy) : t;
  }
}
const gl = /* @__PURE__ */ Symbol.for("v-scx"), _l = () => hl(gl);
function vl(e, t, n) {
  return yl(e, t, n);
}
function yl(e, t, n = me) {
  const { immediate: s, deep: i, flush: o, once: r } = n, a = tt({}, n), l = t && s || !t && o !== "post";
  let f;
  if (kn) {
    if (o === "sync") {
      const E = _l();
      f = E.__watcherHandles || (E.__watcherHandles = []);
    } else if (!l) {
      const E = () => {
      };
      return E.stop = Bt, E.resume = Bt, E.pause = Bt, E;
    }
  }
  const d = Lt;
  a.call = (E, R, C) => dt(E, d, R, C);
  let g = !1;
  o === "post" ? a.scheduler = (E) => {
    ke(E, d && d.suspense);
  } : o !== "sync" && (g = !0, a.scheduler = (E, R) => {
    R ? E() : Mi(E);
  }), a.augmentJob = (E) => {
    t && (E.flags |= 4), g && (E.flags |= 2, d && (E.id = d.uid, E.i = d));
  };
  const y = ul(e, t, a);
  return kn && (f ? f.push(y) : l && y()), y;
}
const bl = /* @__PURE__ */ Symbol("_vte"), Ss = (e) => e.__isTeleport, js = /* @__PURE__ */ Symbol("_leaveCb");
function xl(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== At) {
        t = n;
        break;
      }
  }
  return t;
}
function mr(e) {
  if (!hr(e))
    return Ss(e.type) && e.children ? xl(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && re(n.default))
      return n.default();
  }
}
function Pi(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Pi(
      Ss(n.type) && mr(n) || n,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Tl(e, t) {
  return re(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    tt({ name: e.name }, t, { setup: e })
  ) : e;
}
function El(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ki(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const cs = /* @__PURE__ */ new WeakMap();
function Sn(e, t, n, s, i = !1) {
  if (W(e)) {
    e.forEach(
      (C, S) => Sn(
        C,
        t && (W(t) ? t[S] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (An(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Sn(e, t, n, s.component.subTree);
    return;
  }
  const o = s.shapeFlag & 4 ? Cs(s.component) : s.el, r = i ? null : o, { i: a, r: l } = e, f = t && t.r, d = a.refs === me ? a.refs = {} : a.refs, g = a.setupState, y = /* @__PURE__ */ ie(g), E = g === me ? $o : (C) => Ki(d, C) ? !1 : ae(y, C), R = (C, S) => !(S && Ki(d, S));
  if (f != null && f !== l) {
    if (zi(t), Te(f))
      d[f] = null, E(f) && (g[f] = null);
    else if (/* @__PURE__ */ Re(f)) {
      const C = t;
      R(f, C.k) && (f.value = null), C.k && (d[C.k] = null);
    }
  }
  if (re(l))
    Gn(l, a, 12, [r, d]);
  else {
    const C = Te(l), S = /* @__PURE__ */ Re(l);
    if (C || S) {
      const j = () => {
        if (e.f) {
          const J = C ? E(l) ? g[l] : d[l] : R() || !e.k ? l.value : d[e.k];
          if (i)
            W(J) && jo(J, o);
          else if (W(J))
            J.includes(o) || J.push(o);
          else if (C)
            d[l] = [o], E(l) && (g[l] = d[l]);
          else {
            const ee = [o];
            R(l, e.k) && (l.value = ee), e.k && (d[e.k] = ee);
          }
        } else C ? (d[l] = r, E(l) && (g[l] = r)) : S && (R(l, e.k) && (l.value = r), e.k && (d[e.k] = r));
      };
      if (r) {
        const J = () => {
          j(), cs.delete(e);
        };
        J.id = -1, cs.set(e, J), ke(J, n);
      } else
        zi(e), j();
    }
  }
}
function zi(e) {
  const t = cs.get(e);
  t && (t.flags |= 8, cs.delete(e));
}
Ts().requestIdleCallback;
Ts().cancelIdleCallback;
const An = (e) => !!e.type.__asyncLoader, hr = (e) => e.type.__isKeepAlive;
function wl(e, t, n = Lt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...r) => {
      kt();
      const a = Vi(n), l = dt(t, n, e, r);
      return a(), Ot(), l;
    });
    return s ? i.unshift(o) : i.push(o), o;
  }
}
const gr = (e) => (t, n = Lt) => {
  (!kn || e === "sp") && wl(e, (...s) => t(...s), n);
}, Sl = gr("m"), Al = gr("um"), Il = /* @__PURE__ */ Symbol.for("v-ndc");
function _e(e, t, n, s) {
  let i;
  const o = n, r = W(e);
  if (r || Te(e)) {
    const a = r && /* @__PURE__ */ Kt(e);
    let l = !1, f = !1;
    a && (l = !/* @__PURE__ */ Xe(e), f = /* @__PURE__ */ St(e), e = Es(e)), i = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      i[d] = t(
        l ? f ? an(qe(e[d])) : qe(e[d]) : e[d],
        d,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++)
      i[a] = t(a + 1, a, void 0, o);
  } else if (he(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (a, l) => t(a, l, void 0, o)
      );
    else {
      const a = Object.keys(e);
      i = new Array(a.length);
      for (let l = 0, f = a.length; l < f; l++) {
        const d = a[l];
        i[l] = t(e[d], d, l, o);
      }
    }
  else
    i = [];
  return i;
}
const ri = (e) => e ? kr(e) ? Cs(e) : ri(e.parent) : null, In = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ tt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ri(e.parent),
    $root: (e) => ri(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Mi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = cr.bind(e.proxy)),
    $watch: (e) => Bt
  })
), Gs = (e, t) => e !== me && !e.__isScriptSetup && ae(e, t), Cl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: o, accessCache: r, type: a, appContext: l } = e;
    if (t[0] !== "$") {
      const y = r[t];
      if (y !== void 0)
        switch (y) {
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
        if (Gs(s, t))
          return r[t] = 1, s[t];
        if (ae(o, t))
          return r[t] = 3, o[t];
        if (n !== me && ae(n, t))
          return r[t] = 4, n[t];
        r[t] = 0;
      }
    }
    const f = In[t];
    let d, g;
    if (f)
      return t === "$attrs" && Ie(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== me && ae(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      g = l.config.globalProperties, ae(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: o } = e;
    return Gs(i, t) ? (i[t] = n, !0) : ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: o, type: r }
  }, a) {
    let l;
    return !!(n[a] || Gs(t, a) || ae(o, a) || ae(s, a) || ae(In, a) || ae(i.config.globalProperties, a) || (l = r.__cssModules) && l[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ae(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function _r() {
  return {
    app: null,
    config: {
      isNativeTag: $o,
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
let Ml = 0;
function Pl(e, t) {
  return function(s, i = null) {
    re(s) || (s = tt({}, s)), i != null && !he(i) && (i = null);
    const o = _r(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const f = o.app = {
      _uid: Ml++,
      _component: s,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: lc,
      get config() {
        return o.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return r.has(d) || (d && re(d.install) ? (r.add(d), d.install(f, ...g)) : re(d) && (r.add(d), d(f, ...g))), f;
      },
      mixin(d) {
        return f;
      },
      component(d, g) {
        return g ? (o.components[d] = g, f) : o.components[d];
      },
      directive(d, g) {
        return g ? (o.directives[d] = g, f) : o.directives[d];
      },
      mount(d, g, y) {
        if (!l) {
          const E = f._ceVNode || Et(s, i);
          return E.appContext = o, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(E, d, y), l = !0, f._container = d, d.__vue_app__ = f, Cs(E.component);
        }
      },
      onUnmount(d) {
        a.push(d);
      },
      unmount() {
        l && (dt(
          a,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(d, g) {
        return o.provides[d] = g, f;
      },
      runWithContext(d) {
        const g = on;
        on = f;
        try {
          return d();
        } finally {
          on = g;
        }
      }
    };
    return f;
  };
}
let on = null;
const Nl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ze(t)}Modifiers`] || e[`${Wt(t)}Modifiers`];
function Rl(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || me;
  let i = n;
  const o = t.startsWith("update:"), r = o && Nl(s, t.slice(7));
  r && (r.trim && (i = n.map((d) => Te(d) ? d.trim() : d)), r.number && (i = n.map(xs)));
  let a, l = s[a = Vs(t)] || // also try camelCase event handler (#2249)
  s[a = Vs(Ze(t))];
  !l && o && (l = s[a = Vs(Wt(t))]), l && dt(
    l,
    e,
    6,
    i
  );
  const f = s[a + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, dt(
      f,
      e,
      6,
      i
    );
  }
}
function Vl(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let r = {};
  return o ? (W(o) ? o.forEach((a) => r[a] = null) : tt(r, o), he(e) && s.set(e, r), r) : (he(e) && s.set(e, null), null);
}
function As(e, t) {
  return !e || !vs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ae(e, t[0].toLowerCase() + t.slice(1)) || ae(e, Wt(t)) || ae(e, t));
}
function Wi(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [o],
    slots: r,
    attrs: a,
    emit: l,
    render: f,
    renderCache: d,
    props: g,
    data: y,
    setupState: E,
    ctx: R,
    inheritAttrs: C
  } = e, S = ls(e);
  let j, J;
  try {
    if (n.shapeFlag & 4) {
      const V = i || s, X = V;
      j = at(
        f.call(
          X,
          V,
          d,
          g,
          E,
          y,
          R
        )
      ), J = a;
    } else {
      const V = t;
      j = at(
        V.length > 1 ? V(
          g,
          { attrs: a, slots: r, emit: l }
        ) : V(
          g,
          null
        )
      ), J = t.props ? a : kl(a);
    }
  } catch (V) {
    zt.length = 0, ws(V, e, 1), j = Et(At);
  }
  let ee = j;
  if (J && C !== !1) {
    const V = Object.keys(J), { shapeFlag: X } = ee;
    V.length && X & 7 && (o && V.some(ys) && (J = Ol(
      J,
      o
    )), ee = ln(ee, J, !1, !0));
  }
  if (n.dirs && (ee = ln(ee, null, !1, !0), ee.dirs = ee.dirs ? ee.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const V = Ss(ee.type) && mr(ee) || ee;
    Pi(V, n.transition);
  }
  return j = ee, ls(S), j;
}
const kl = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || vs(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ol = (e, t) => {
  const n = {};
  for (const s in e)
    (!ys(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Ll(e, t, n) {
  const { props: s, children: i, component: o } = e, { props: r, children: a, patchFlag: l } = t, f = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? Ji(s, r, f) : !!r;
    if (l & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const y = d[g];
        if (vr(r, s, y) && !As(f, y))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === r ? !1 : s ? r ? Ji(s, r, f) : !0 : !!r;
  return !1;
}
function Ji(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const o = s[i];
    if (vr(t, e, o) && !As(n, o))
      return !0;
  }
  return !1;
}
function vr(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && he(s) && he(i) ? !Vt(s, i) : s !== i;
}
function $l({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const yr = {}, br = () => Object.create(yr), xr = (e) => Object.getPrototypeOf(e) === yr;
function jl(e, t, n, s = !1) {
  const i = {}, o = br();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Tr(e, t, i, o);
  for (const r in e.propsOptions[0])
    r in i || (i[r] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ nl(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function Gl(e, t, n, s) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: r }
  } = e, a = /* @__PURE__ */ ie(i), [l] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let y = d[g];
        if (As(e.emitsOptions, y))
          continue;
        const E = t[y];
        if (l)
          if (ae(o, y))
            E !== o[y] && (o[y] = E, f = !0);
          else {
            const R = Ze(y);
            i[R] = ai(
              l,
              a,
              R,
              E,
              e,
              !1
            );
          }
        else
          E !== o[y] && (o[y] = E, f = !0);
      }
    }
  } else {
    Tr(e, t, i, o) && (f = !0);
    let d;
    for (const g in a)
      (!t || // for camelCase
      !ae(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Wt(g)) === g || !ae(t, d))) && (l ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[d] !== void 0) && (i[g] = ai(
        l,
        a,
        g,
        void 0,
        e,
        !0
      )) : delete i[g]);
    if (o !== a)
      for (const g in o)
        (!t || !ae(t, g)) && (delete o[g], f = !0);
  }
  f && yt(e.attrs, "set", "");
}
function Tr(e, t, n, s) {
  const [i, o] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let l in t) {
      if (Tn(l))
        continue;
      const f = t[l];
      let d;
      i && ae(i, d = Ze(l)) ? !o || !o.includes(d) ? n[d] = f : (a || (a = {}))[d] = f : As(e.emitsOptions, l) || (!(l in s) || f !== s[l]) && (s[l] = f, r = !0);
    }
  if (o) {
    const l = /* @__PURE__ */ ie(n), f = a || me;
    for (let d = 0; d < o.length; d++) {
      const g = o[d];
      n[g] = ai(
        i,
        l,
        g,
        f[g],
        e,
        !ae(f, g)
      );
    }
  }
  return r;
}
function ai(e, t, n, s, i, o) {
  const r = e[n];
  if (r != null) {
    const a = ae(r, "default");
    if (a && s === void 0) {
      const l = r.default;
      if (r.type !== Function && !r.skipFactory && re(l)) {
        const { propsDefaults: f } = i;
        if (n in f)
          s = f[n];
        else {
          const d = Vi(i);
          s = f[n] = l.call(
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
    ] && (s === "" || s === Wt(n)) && (s = !0));
  }
  return s;
}
function Dl(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const o = e.props, r = {}, a = [];
  if (!o)
    return he(e) && s.set(e, tn), tn;
  if (W(o))
    for (let f = 0; f < o.length; f++) {
      const d = Ze(o[f]);
      Xi(d) && (r[d] = me);
    }
  else if (o)
    for (const f in o) {
      const d = Ze(f);
      if (Xi(d)) {
        const g = o[f], y = r[d] = W(g) || re(g) ? { type: g } : tt({}, g), E = y.type;
        let R = !1, C = !0;
        if (W(E))
          for (let S = 0; S < E.length; ++S) {
            const j = E[S], J = re(j) && j.name;
            if (J === "Boolean") {
              R = !0;
              break;
            } else J === "String" && (C = !1);
          }
        else
          R = re(E) && E.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = R, y[
          1
          /* shouldCastTrue */
        ] = C, (R || ae(y, "default")) && a.push(d);
      }
    }
  const l = [r, a];
  return he(e) && s.set(e, l), l;
}
function Xi(e) {
  return e[0] !== "$" && !Tn(e);
}
const Ni = (e) => e === "_" || e === "_ctx" || e === "$stable", Ri = (e) => W(e) ? e.map(at) : [at(e)], Fl = (e, t, n) => {
  if (t._n)
    return t;
  const s = ml((...i) => Ri(t(...i)), n);
  return s._c = !1, s;
}, Er = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Ni(i)) continue;
    const o = e[i];
    if (re(o))
      t[i] = Fl(i, o, s);
    else if (o != null) {
      const r = Ri(o);
      t[i] = () => r;
    }
  }
}, wr = (e, t) => {
  const n = Ri(t);
  e.slots.default = () => n;
}, Sr = (e, t, n) => {
  for (const s in t)
    (n || !Ni(s)) && (e[s] = t[s]);
}, Ul = (e, t, n) => {
  const s = e.slots = br();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Sr(s, t, n), n && Bo(s, "_", i, !0)) : Er(t, s);
  } else t && wr(e, t);
}, Bl = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let o = !0, r = me;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? o = !1 : Sr(i, t, n) : (o = !t.$stable, Er(t, i)), r = t;
  } else t && (wr(e, t), r = { default: 1 });
  if (o)
    for (const a in i)
      !Ni(a) && r[a] == null && delete i[a];
}, ke = Jl;
function Hl(e) {
  return Kl(e);
}
function Kl(e, t) {
  const n = Ts();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: o,
    createElement: r,
    createText: a,
    createComment: l,
    setText: f,
    setElementText: d,
    parentNode: g,
    nextSibling: y,
    setScopeId: E = Bt,
    insertStaticContent: R
  } = e, C = (m, h, v, w = null, b = null, x = null, M = void 0, I = null, A = !!h.dynamicChildren) => {
    if (m === h)
      return;
    m && !gn(m, h) && (w = Ve(m), we(m, b, x, !0), m = null), h.patchFlag === -2 && (A = !1, h.dynamicChildren = null);
    const { type: T, ref: U, shapeFlag: P } = h;
    switch (T) {
      case Is:
        S(m, h, v, w);
        break;
      case At:
        j(m, h, v, w);
        break;
      case Fs:
        m == null && J(h, v, w, M);
        break;
      case K:
        Jt(
          m,
          h,
          v,
          w,
          b,
          x,
          M,
          I,
          A
        );
        break;
      default:
        P & 1 ? X(
          m,
          h,
          v,
          w,
          b,
          x,
          M,
          I,
          A
        ) : P & 6 ? $(
          m,
          h,
          v,
          w,
          b,
          x,
          M,
          I,
          A
        ) : (P & 64 || P & 128) && T.process(
          m,
          h,
          v,
          w,
          b,
          x,
          M,
          I,
          A,
          ft
        );
    }
    U != null && b ? Sn(U, m && m.ref, x, h || m, !h) : U == null && m && m.ref != null && Sn(m.ref, null, x, m, !0);
  }, S = (m, h, v, w) => {
    if (m == null)
      s(
        h.el = a(h.children),
        v,
        w
      );
    else {
      const b = h.el = m.el;
      h.children !== m.children && f(b, h.children);
    }
  }, j = (m, h, v, w) => {
    m == null ? s(
      h.el = l(h.children || ""),
      v,
      w
    ) : h.el = m.el;
  }, J = (m, h, v, w) => {
    [m.el, m.anchor] = R(
      m.children,
      h,
      v,
      w,
      m.el,
      m.anchor
    );
  }, ee = ({ el: m, anchor: h }, v, w) => {
    let b;
    for (; m && m !== h; )
      b = y(m), s(m, v, w), m = b;
    s(h, v, w);
  }, V = ({ el: m, anchor: h }) => {
    let v;
    for (; m && m !== h; )
      v = y(m), i(m), m = v;
    i(h);
  }, X = (m, h, v, w, b, x, M, I, A) => {
    if (h.type === "svg" ? M = "svg" : h.type === "math" && (M = "mathml"), m == null)
      Ae(
        h,
        v,
        w,
        b,
        x,
        M,
        I,
        A
      );
    else {
      const T = m.el && m.el._isVueCE ? m.el : null;
      try {
        T && T._beginPatch(), de(
          m,
          h,
          b,
          x,
          M,
          I,
          A
        );
      } finally {
        T && T._endPatch();
      }
    }
  }, Ae = (m, h, v, w, b, x, M, I) => {
    let A, T;
    const { props: U, shapeFlag: P, transition: D, dirs: H } = m;
    if (A = m.el = r(
      m.type,
      x,
      U && U.is,
      U
    ), P & 8 ? d(A, m.children) : P & 16 && fe(
      m.children,
      A,
      null,
      w,
      b,
      Ds(m, x),
      M,
      I
    ), H && Dt(m, null, w, "created"), Me(A, m, m.scopeId, M, w), U) {
      for (const ne in U)
        ne !== "value" && !Tn(ne) && o(A, ne, null, U[ne], x, w);
      "value" in U && o(A, "value", null, U.value, x), (T = U.onVnodeBeforeMount) && st(T, w, m);
    }
    H && Dt(m, null, w, "beforeMount");
    const z = zl(b, D);
    z && D.beforeEnter(A), s(A, h, v), ((T = U && U.onVnodeMounted) || z || H) && ke(() => {
      T && st(T, w, m), z && D.enter(A), H && Dt(m, null, w, "mounted");
    }, b);
  }, Me = (m, h, v, w, b) => {
    if (v && E(m, v), w)
      for (let x = 0; x < w.length; x++)
        E(m, w[x]);
    if (b) {
      let x = b.subTree;
      if (h === x || Mr(x.type) && (x.ssContent === h || x.ssFallback === h)) {
        const M = b.vnode;
        Me(
          m,
          M,
          M.scopeId,
          M.slotScopeIds,
          b.parent
        );
      }
    }
  }, fe = (m, h, v, w, b, x, M, I, A = 0) => {
    for (let T = A; T < m.length; T++) {
      const U = m[T] = I ? vt(m[T]) : at(m[T]);
      C(
        null,
        U,
        h,
        v,
        w,
        b,
        x,
        M,
        I
      );
    }
  }, de = (m, h, v, w, b, x, M) => {
    const I = h.el = m.el;
    let { patchFlag: A, dynamicChildren: T, dirs: U } = h;
    A |= m.patchFlag & 16;
    const P = m.props || me, D = h.props || me;
    let H;
    if (v && Ft(v, !1), (H = D.onVnodeBeforeUpdate) && st(H, v, h, m), U && Dt(h, m, v, "beforeUpdate"), v && Ft(v, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    T && (!m.dynamicChildren || m.dynamicChildren.length !== T.length) && (A = 0, M = !1, T = null), (P.innerHTML && D.innerHTML == null || P.textContent && D.textContent == null) && d(I, ""), T ? Ee(
      m.dynamicChildren,
      T,
      I,
      v,
      w,
      Ds(h, b),
      x
    ) : M || Ye(
      m,
      h,
      I,
      null,
      v,
      w,
      Ds(h, b),
      x,
      !1
    ), A > 0) {
      if (A & 16)
        le(I, P, D, v, b);
      else if (A & 2 && P.class !== D.class && o(I, "class", null, D.class, b), A & 4 && o(I, "style", P.style, D.style, b), A & 8) {
        const z = h.dynamicProps;
        for (let ne = 0; ne < z.length; ne++) {
          const se = z[ne], ge = P[se], ye = D[se];
          (ye !== ge || se === "value") && o(I, se, ge, ye, b, v);
        }
      }
      A & 1 && m.children !== h.children && d(I, h.children);
    } else !M && T == null && le(I, P, D, v, b);
    ((H = D.onVnodeUpdated) || U) && ke(() => {
      H && st(H, v, h, m), U && Dt(h, m, v, "updated");
    }, w);
  }, Ee = (m, h, v, w, b, x, M) => {
    for (let I = 0; I < h.length; I++) {
      const A = m[I], T = h[I], U = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        A.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (A.type === K || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !gn(A, T) || // - In the case of a component, it could contain anything.
        A.shapeFlag & 198) ? g(A.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      C(
        A,
        T,
        U,
        null,
        w,
        b,
        x,
        M,
        !0
      );
    }
  }, le = (m, h, v, w, b) => {
    if (h !== v) {
      if (h !== me)
        for (const x in h)
          !Tn(x) && !(x in v) && o(
            m,
            x,
            h[x],
            null,
            b,
            w
          );
      for (const x in v) {
        if (Tn(x)) continue;
        const M = v[x], I = h[x];
        M !== I && x !== "value" && o(m, x, I, M, b, w);
      }
      "value" in v && o(m, "value", h.value, v.value, b);
    }
  }, Jt = (m, h, v, w, b, x, M, I, A) => {
    const T = h.el = m ? m.el : a(""), U = h.anchor = m ? m.anchor : a("");
    let { patchFlag: P, dynamicChildren: D, slotScopeIds: H } = h;
    H && (I = I ? I.concat(H) : H), m == null ? (s(T, v, w), s(U, v, w), fe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      v,
      U,
      b,
      x,
      M,
      I,
      A
    )) : P > 0 && P & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren && m.dynamicChildren.length === D.length ? (Ee(
      m.dynamicChildren,
      D,
      v,
      b,
      x,
      M,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || b && h === b.subTree) && Ar(
      m,
      h,
      !0
      /* shallow */
    )) : Ye(
      m,
      h,
      v,
      U,
      b,
      x,
      M,
      I,
      A
    );
  }, $ = (m, h, v, w, b, x, M, I, A) => {
    h.slotScopeIds = I, m == null ? h.shapeFlag & 512 ? b.ctx.activate(
      h,
      v,
      w,
      M,
      A
    ) : G(
      h,
      v,
      w,
      b,
      x,
      M,
      A
    ) : Y(m, h, A);
  }, G = (m, h, v, w, b, x, M) => {
    const I = m.component = tc(
      m,
      w,
      b
    );
    if (hr(m) && (I.ctx.renderer = ft), sc(I, !1, M), I.asyncDep) {
      if (b && b.registerDep(I, Z, M), !m.el) {
        const A = I.subTree = Et(At);
        j(null, A, h, v), m.placeholder = A.el;
      }
    } else
      Z(
        I,
        m,
        h,
        v,
        b,
        x,
        M
      );
  }, Y = (m, h, v) => {
    const w = h.component = m.component;
    if (Ll(m, h, v))
      if (w.asyncDep && !w.asyncResolved) {
        ce(w, h, v);
        return;
      } else
        w.next = h, w.update();
    else
      h.el = m.el, w.vnode = h;
  }, Z = (m, h, v, w, b, x, M) => {
    const I = () => {
      if (m.isMounted) {
        let { next: P, bu: D, u: H, parent: z, vnode: ne } = m;
        {
          const Be = Ir(m);
          if (Be) {
            P && (P.el = ne.el, ce(m, P, M)), Be.asyncDep.then(() => {
              ke(() => {
                m.isUnmounted || T();
              }, b);
            });
            return;
          }
        }
        let se = P, ge;
        Ft(m, !1), P ? (P.el = ne.el, ce(m, P, M)) : P = ne, D && ss(D), (ge = P.props && P.props.onVnodeBeforeUpdate) && st(ge, z, P, ne), Ft(m, !0);
        const ye = Wi(m), Ue = m.subTree;
        m.subTree = ye, C(
          Ue,
          ye,
          // parent may have changed if it's in a teleport
          g(Ue.el),
          // anchor may have changed if it's in a fragment
          Ve(Ue),
          m,
          b,
          x
        ), P.el = ye.el, se === null && $l(m, ye.el), H && ke(H, b), (ge = P.props && P.props.onVnodeUpdated) && ke(
          () => st(ge, z, P, ne),
          b
        );
      } else {
        let P;
        const { el: D, props: H } = h, { bm: z, m: ne, parent: se, root: ge, type: ye } = m, Ue = An(h);
        Ft(m, !1), z && ss(z), !Ue && (P = H && H.onVnodeBeforeMount) && st(P, se, h), Ft(m, !0);
        {
          ge.ce && ge.ce._hasShadowRoot() && ge.ce._injectChildStyle(
            ye,
            m.parent ? m.parent.type : void 0
          );
          const Be = m.subTree = Wi(m);
          C(
            null,
            Be,
            v,
            w,
            m,
            b,
            x
          ), h.el = Be.el;
        }
        if (ne && ke(ne, b), !Ue && (P = H && H.onVnodeMounted)) {
          const Be = h;
          ke(
            () => st(P, se, Be),
            b
          );
        }
        (h.shapeFlag & 256 || se && An(se.vnode) && se.vnode.shapeFlag & 256) && m.a && ke(m.a, b), m.isMounted = !0, h = v = w = null;
      }
    };
    m.scope.on();
    const A = m.effect = new Wo(I);
    m.scope.off();
    const T = m.update = A.run.bind(A), U = m.job = A.runIfDirty.bind(A);
    U.i = m, U.id = m.uid, A.scheduler = () => Mi(U), Ft(m, !0), T();
  }, ce = (m, h, v) => {
    h.component = m;
    const w = m.vnode.props;
    m.vnode = h, m.next = null, Gl(m, h.props, w, v), Bl(m, h.children, v), kt(), Hi(m), Ot();
  }, Ye = (m, h, v, w, b, x, M, I, A = !1) => {
    const T = m && m.children, U = m ? m.shapeFlag : 0, P = h.children, { patchFlag: D, shapeFlag: H } = h;
    if (D > 0) {
      if (D & 128) {
        be(
          T,
          P,
          v,
          w,
          b,
          x,
          M,
          I,
          A
        );
        return;
      } else if (D & 256) {
        nt(
          T,
          P,
          v,
          w,
          b,
          x,
          M,
          I,
          A
        );
        return;
      }
    }
    H & 8 ? (U & 16 && Fe(T, b, x), P !== T && d(v, P)) : U & 16 ? H & 16 ? be(
      T,
      P,
      v,
      w,
      b,
      x,
      M,
      I,
      A
    ) : Fe(T, b, x, !0) : (U & 8 && d(v, ""), H & 16 && fe(
      P,
      v,
      w,
      b,
      x,
      M,
      I,
      A
    ));
  }, nt = (m, h, v, w, b, x, M, I, A) => {
    m = m || tn, h = h || tn;
    const T = m.length, U = h.length, P = Math.min(T, U);
    let D;
    for (D = 0; D < P; D++) {
      const H = h[D] = A ? vt(h[D]) : at(h[D]);
      C(
        m[D],
        H,
        v,
        null,
        b,
        x,
        M,
        I,
        A
      );
    }
    T > U ? Fe(
      m,
      b,
      x,
      !0,
      !1,
      P
    ) : fe(
      h,
      v,
      w,
      b,
      x,
      M,
      I,
      A,
      P
    );
  }, be = (m, h, v, w, b, x, M, I, A) => {
    let T = 0;
    const U = h.length;
    let P = m.length - 1, D = U - 1;
    for (; T <= P && T <= D; ) {
      const H = m[T], z = h[T] = A ? vt(h[T]) : at(h[T]);
      if (gn(H, z))
        C(
          H,
          z,
          v,
          null,
          b,
          x,
          M,
          I,
          A
        );
      else
        break;
      T++;
    }
    for (; T <= P && T <= D; ) {
      const H = m[P], z = h[D] = A ? vt(h[D]) : at(h[D]);
      if (gn(H, z))
        C(
          H,
          z,
          v,
          null,
          b,
          x,
          M,
          I,
          A
        );
      else
        break;
      P--, D--;
    }
    if (T > P) {
      if (T <= D) {
        const H = D + 1, z = H < U ? h[H].el : w;
        for (; T <= D; )
          C(
            null,
            h[T] = A ? vt(h[T]) : at(h[T]),
            v,
            z,
            b,
            x,
            M,
            I,
            A
          ), T++;
      }
    } else if (T > D)
      for (; T <= P; )
        we(m[T], b, x, !0), T++;
    else {
      const H = T, z = T, ne = /* @__PURE__ */ new Map();
      for (T = z; T <= D; T++) {
        const Pe = h[T] = A ? vt(h[T]) : at(h[T]);
        Pe.key != null && ne.set(Pe.key, T);
      }
      let se, ge = 0;
      const ye = D - z + 1;
      let Ue = !1, Be = 0;
      const Gt = new Array(ye);
      for (T = 0; T < ye; T++) Gt[T] = 0;
      for (T = H; T <= P; T++) {
        const Pe = m[T];
        if (ge >= ye) {
          we(Pe, b, x, !0);
          continue;
        }
        let He;
        if (Pe.key != null)
          He = ne.get(Pe.key);
        else
          for (se = z; se <= D; se++)
            if (Gt[se - z] === 0 && gn(Pe, h[se])) {
              He = se;
              break;
            }
        He === void 0 ? we(Pe, b, x, !0) : (Gt[He - z] = T + 1, He >= Be ? Be = He : Ue = !0, C(
          Pe,
          h[He],
          v,
          null,
          b,
          x,
          M,
          I,
          A
        ), ge++);
      }
      const Dn = Ue ? Wl(Gt) : tn;
      for (se = Dn.length - 1, T = ye - 1; T >= 0; T--) {
        const Pe = z + T, He = h[Pe], pn = h[Pe + 1], Fn = Pe + 1 < U ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          pn.el || Cr(pn)
        ) : w;
        Gt[T] === 0 ? C(
          null,
          He,
          v,
          Fn,
          b,
          x,
          M,
          I,
          A
        ) : Ue && (se < 0 || T !== Dn[se] ? xe(He, v, Fn, 2) : se--);
      }
    }
  }, xe = (m, h, v, w, b = null) => {
    const { el: x, type: M, transition: I, children: A, shapeFlag: T } = m;
    if (T & 6) {
      xe(m.component.subTree, h, v, w);
      return;
    }
    if (T & 128) {
      m.suspense.move(h, v, w);
      return;
    }
    if (T & 64) {
      M.move(m, h, v, ft);
      return;
    }
    if (M === K) {
      s(x, h, v);
      for (let P = 0; P < A.length; P++)
        xe(A[P], h, v, w);
      s(m.anchor, h, v);
      return;
    }
    if (M === Fs) {
      ee(m, h, v);
      return;
    }
    if (w !== 2 && T & 1 && I)
      if (w === 0)
        I.persisted && !x[js] ? s(x, h, v) : (I.beforeEnter(x), s(x, h, v), ke(() => I.enter(x), b));
      else {
        const { leave: P, delayLeave: D, afterLeave: H } = I, z = () => {
          m.ctx.isUnmounted ? i(x) : s(x, h, v);
        }, ne = () => {
          const se = x._isLeaving || !!x[js];
          x._isLeaving && x[js](
            !0
            /* cancelled */
          ), I.persisted && !se ? z() : P(x, () => {
            z(), H && H();
          });
        };
        D ? D(x, z, ne) : ne();
      }
    else
      s(x, h, v);
  }, we = (m, h, v, w = !1, b = !1) => {
    const {
      type: x,
      props: M,
      ref: I,
      children: A,
      dynamicChildren: T,
      shapeFlag: U,
      patchFlag: P,
      dirs: D,
      cacheIndex: H,
      memo: z
    } = m;
    if (P === -2 && (b = !1), I != null && (kt(), Sn(I, null, v, m, !0), Ot()), H != null && (h.renderCache[H] = void 0), U & 256) {
      h.ctx.deactivate(m);
      return;
    }
    const ne = U & 1 && D, se = !An(m);
    let ge;
    if (se && (ge = M && M.onVnodeBeforeUnmount) && st(ge, h, m), U & 6)
      $e(m.component, v, w);
    else {
      if (U & 128) {
        m.suspense.unmount(v, w);
        return;
      }
      ne && Dt(m, null, h, "beforeUnmount"), U & 64 ? m.type.remove(
        m,
        h,
        v,
        ft,
        w
      ) : T && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !T.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== K || P > 0 && P & 64) ? Fe(
        T,
        h,
        v,
        !1,
        !0
      ) : (x === K && P & 384 || !b && U & 16) && Fe(A, h, v), w && Le(m);
    }
    const ye = z != null && H == null;
    (se && (ge = M && M.onVnodeUnmounted) || ne || ye) && ke(() => {
      ge && st(ge, h, m), ne && Dt(m, null, h, "unmounted"), ye && (m.el = null);
    }, v);
  }, Le = (m) => {
    const { type: h, el: v, anchor: w, transition: b } = m;
    if (h === K) {
      te(v, w);
      return;
    }
    if (h === Fs) {
      V(m);
      return;
    }
    const x = () => {
      i(v), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (m.shapeFlag & 1 && b && !b.persisted) {
      const { leave: M, delayLeave: I } = b, A = () => M(v, x);
      I ? I(m.el, x, A) : A();
    } else
      x();
  }, te = (m, h) => {
    let v;
    for (; m !== h; )
      v = y(m), i(m), m = v;
    i(h);
  }, $e = (m, h, v) => {
    const { bum: w, scope: b, job: x, subTree: M, um: I, m: A, a: T } = m;
    Yi(A), Yi(T), w && ss(w), b.stop(), x && (x.flags |= 8, we(M, m, h, v)), I && ke(I, h), ke(() => {
      m.isUnmounted = !0;
    }, h);
  }, Fe = (m, h, v, w = !1, b = !1, x = 0) => {
    for (let M = x; M < m.length; M++)
      we(m[M], h, v, w, b);
  }, Ve = (m) => {
    if (m.shapeFlag & 6)
      return Ve(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const h = y(m.anchor || m.el), v = h && h[bl];
    return v ? y(v) : h;
  };
  let Ct = !1;
  const jt = (m, h, v) => {
    let w;
    m == null ? h._vnode && (we(h._vnode, null, null, !0), w = h._vnode.component) : C(
      h._vnode || null,
      m,
      h,
      null,
      null,
      null,
      v
    ), h._vnode = m, Ct || (Ct = !0, Hi(w), dr(), Ct = !1);
  }, ft = {
    p: C,
    um: we,
    m: xe,
    r: Le,
    mt: G,
    mc: fe,
    pc: Ye,
    pbc: Ee,
    n: Ve,
    o: e
  };
  return {
    render: jt,
    hydrate: void 0,
    createApp: Pl(jt)
  };
}
function Ds({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ft({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ar(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (W(s) && W(i))
    for (let o = 0; o < s.length; o++) {
      const r = s[o];
      let a = i[o];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[o] = vt(i[o]), a.el = r.el), !n && a.patchFlag !== -2 && Ar(r, a)), a.type === Is && (a.patchFlag === -1 && (a = i[o] = vt(a)), a.el = r.el), a.type === At && !a.el && (a.el = r.el);
    }
}
function Wl(e) {
  const t = e.slice(), n = [0];
  let s, i, o, r, a;
  const l = e.length;
  for (s = 0; s < l; s++) {
    const f = e[s];
    if (f !== 0) {
      if (i = n[n.length - 1], e[i] < f) {
        t[s] = i, n.push(s);
        continue;
      }
      for (o = 0, r = n.length - 1; o < r; )
        a = o + r >> 1, e[n[a]] < f ? o = a + 1 : r = a;
      f < e[n[o]] && (o > 0 && (t[s] = n[o - 1]), n[o] = s);
    }
  }
  for (o = n.length, r = n[o - 1]; o-- > 0; )
    n[o] = r, r = t[r];
  return n;
}
function Ir(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ir(t);
}
function Yi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Cr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Cr(t.subTree) : null;
}
const Mr = (e) => e.__isSuspense;
function Jl(e, t) {
  t && t.pendingBranch ? W(e) ? t.effects.push(...e) : t.effects.push(e) : pl(e);
}
const K = /* @__PURE__ */ Symbol.for("v-fgt"), Is = /* @__PURE__ */ Symbol.for("v-txt"), At = /* @__PURE__ */ Symbol.for("v-cmt"), Fs = /* @__PURE__ */ Symbol.for("v-stc"), zt = [];
let Ge = null;
function N(e = !1) {
  zt.push(Ge = e ? null : []);
}
function Pr() {
  zt.pop(), Ge = zt[zt.length - 1] || null;
}
let Rn = 1;
function Zi(e, t = !1) {
  Rn += e, e < 0 && Ge && t && (Ge.hasOnce = !0);
}
function Nr(e) {
  return e.dynamicChildren = Rn > 0 ? Ge || tn : null, Pr(), Rn > 0 && Ge && Ge.push(e), e;
}
function k(e, t, n, s, i, o) {
  return Nr(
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
function Xl(e, t, n, s, i) {
  return Nr(
    Et(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Rr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function gn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Vr = ({ key: e }) => e ?? null, is = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Te(e) || /* @__PURE__ */ Re(e) || re(e) ? { i: Je, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, i = null, o = e === K ? 0 : 1, r = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Vr(t),
    ref: t && is(t),
    scopeId: pr,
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
    ctx: Je
  };
  return a ? (us(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= Te(n) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Ge && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ge.push(l), l;
}
const Et = Yl;
function Yl(e, t = null, n = null, s = 0, i = null, o = !1) {
  if ((!e || e === Il) && (e = At), Rr(e)) {
    const a = ln(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && us(a, n), Rn > 0 && !o && Ge && (a.shapeFlag & 6 ? Ge[Ge.indexOf(e)] = a : Ge.push(a)), a.patchFlag = -2, a;
  }
  if (ac(e) && (e = e.__vccOpts), t) {
    t = Zl(t);
    let { class: a, style: l } = t;
    a && !Te(a) && (t.class = ot(a)), he(l) && (/* @__PURE__ */ Ci(l) && !W(l) && (l = tt({}, l)), t.style = bi(l));
  }
  const r = Te(e) ? 1 : Mr(e) ? 128 : Ss(e) ? 64 : he(e) ? 4 : re(e) ? 2 : 0;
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
function Zl(e) {
  return e ? /* @__PURE__ */ Ci(e) || xr(e) ? tt({}, e) : e : null;
}
function ln(e, t, n = !1, s = !1) {
  const { props: i, ref: o, patchFlag: r, children: a, transition: l } = e, f = t ? Ql(i || {}, t) : i, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Vr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? W(o) ? o.concat(is(t)) : [o, is(t)] : is(t)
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
    patchFlag: t && e.type !== K ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && ln(e.ssContent),
    ssFallback: e.ssFallback && ln(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return l && s && Pi(
    d,
    l.clone(d)
  ), d;
}
function gt(e = " ", t = 0) {
  return Et(Is, null, e, t);
}
function ze(e = "", t = !1) {
  return t ? (N(), Xl(At, null, e)) : Et(At, null, e);
}
function at(e) {
  return e == null || typeof e == "boolean" ? Et(At) : W(e) ? Et(
    K,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Rr(e) ? vt(e) : Et(Is, null, String(e));
}
function vt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ln(e);
}
function us(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (W(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), us(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !xr(t) ? t._ctx = Je : i === 3 && Je && (Je.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (re(t)) {
    if (s & 65) {
      us(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Je }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [gt(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ql(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = ot([t.class, s.class]));
      else if (i === "style")
        t.style = bi([t.style, s.style]);
      else if (vs(i)) {
        const o = t[i], r = s[i];
        r && o !== r && !(W(o) && o.includes(r)) ? t[i] = o ? [].concat(o, r) : r : r == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ys(i) && (t[i] = r);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function st(e, t, n, s = null) {
  dt(e, t, 7, [
    n,
    s
  ]);
}
const ql = _r();
let ec = 0;
function tc(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || ql, o = {
    uid: ec++,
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
    scope: new $a(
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
    propsOptions: Dl(s, i),
    emitsOptions: Vl(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: me,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: me,
    data: me,
    props: me,
    attrs: me,
    slots: me,
    refs: me,
    setupState: me,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Rl.bind(null, o), e.ce && e.ce(o), o;
}
let Lt = null;
const nc = () => Lt || Je;
let ds, Vn;
{
  const e = Ts(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (o) => {
      i.length > 1 ? i.forEach((r) => r(o)) : i[0](o);
    };
  };
  ds = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Lt = n
  ), Vn = t(
    "__VUE_SSR_SETTERS__",
    (n) => kn = n
  );
}
const Vi = (e) => {
  const t = Lt;
  return ds(e), e.scope.on(), () => {
    e.scope.off(), ds(t);
  };
}, Qi = () => {
  Lt && Lt.scope.off(), ds(null);
};
function kr(e) {
  return e.vnode.shapeFlag & 4;
}
let kn = !1;
function sc(e, t = !1, n = !1) {
  t && Vn(t);
  const { props: s, children: i } = e.vnode, o = kr(e);
  jl(e, s, o, t), Ul(e, i, n || t);
  const r = o ? ic(e, t) : void 0;
  return t && Vn(!1), r;
}
function ic(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Cl);
  const { setup: s } = n;
  if (s) {
    kt();
    const i = e.setupContext = s.length > 1 ? rc(e) : null, o = Vi(e), r = Gn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Go(r);
    if (Ot(), o(), (a || e.sp) && !An(e) && El(e), a) {
      if (r.then(Qi, Qi), t)
        return r.then((l) => {
          Vn(!0);
          try {
            qi(e, l, t);
          } finally {
            Vn(!1);
          }
        }).catch((l) => {
          ws(l, e, 0);
        });
      e.asyncDep = r;
    } else
      qi(e, r);
  } else
    Or(e);
}
function qi(e, t, n) {
  re(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : he(t) && (e.setupState = ar(t)), Or(e);
}
function Or(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Bt);
}
const oc = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function rc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, oc),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Cs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ar(sl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in In)
        return In[n](e);
    },
    has(t, n) {
      return n in t || n in In;
    }
  })) : e.proxy;
}
function ac(e) {
  return re(e) && "__vccOpts" in e;
}
const pe = (e, t) => /* @__PURE__ */ ll(e, t, kn), lc = "3.5.41";
let li;
const eo = typeof window < "u" && window.trustedTypes;
if (eo)
  try {
    li = /* @__PURE__ */ eo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Lr = li ? (e) => li.createHTML(e) : (e) => e, cc = "http://www.w3.org/2000/svg", uc = "http://www.w3.org/1998/Math/MathML", _t = typeof document < "u" ? document : null, to = _t && /* @__PURE__ */ _t.createElement("template"), dc = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? _t.createElementNS(cc, e) : t === "mathml" ? _t.createElementNS(uc, e) : n ? _t.createElement(e, { is: n }) : _t.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => _t.createTextNode(e),
  createComment: (e) => _t.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => _t.querySelector(e),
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
      to.innerHTML = Lr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = to.content;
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
}, fc = /* @__PURE__ */ Symbol("_vtc");
function pc(e, t, n) {
  const s = e[fc];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const no = /* @__PURE__ */ Symbol("_vod"), mc = /* @__PURE__ */ Symbol("_vsh"), hc = /* @__PURE__ */ Symbol(""), gc = /(?:^|;)\s*display\s*:/;
function _c(e, t, n) {
  const s = e.style, i = Te(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (Te(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && yn(s, a, "");
        }
      else
        for (const r in t)
          n[r] == null && yn(s, r, "");
    for (const r in n) {
      r === "display" && (o = !0);
      const a = n[r];
      a != null ? yc(
        e,
        r,
        !Te(t) && t ? t[r] : void 0,
        a
      ) || yn(s, r, a) : yn(s, r, "");
    }
  } else if (i) {
    if (t !== n) {
      const r = s[hc];
      r && (n += ";" + r), s.cssText = n, o = gc.test(n);
    }
  } else t && e.removeAttribute("style");
  no in e && (e[no] = o ? s.display : "", e[mc] && (s.display = "none"));
}
const so = /\s*!important$/;
function yn(e, t, n) {
  if (W(n))
    n.forEach((s) => yn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = vc(e, t);
    so.test(n) ? e.setProperty(
      Wt(s),
      n.replace(so, ""),
      "important"
    ) : e[s] = n;
  }
}
const io = ["Webkit", "Moz", "ms"], Us = {};
function vc(e, t) {
  const n = Us[t];
  if (n)
    return n;
  let s = Ze(t);
  if (s !== "filter" && s in e)
    return Us[t] = s;
  s = Uo(s);
  for (let i = 0; i < io.length; i++) {
    const o = io[i] + s;
    if (o in e)
      return Us[t] = o;
  }
  return t;
}
function yc(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Te(s) && n === s;
}
const oo = "http://www.w3.org/1999/xlink";
function ro(e, t, n, s, i, o = Oa(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(oo, t.slice(6, t.length)) : e.setAttributeNS(oo, t, n) : n == null || o && !Ho(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : ut(n) ? String(n) : n
  );
}
function ao(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Lr(n) : n);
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
    a === "boolean" ? n = Ho(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(i || t);
}
function xt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function bc(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const lo = /* @__PURE__ */ Symbol("_vei");
function xc(e, t, n, s, i = null) {
  const o = e[lo] || (e[lo] = {}), r = o[t];
  if (s && r)
    r.value = s;
  else {
    const [a, l] = wc(t);
    if (s) {
      const f = o[t] = Ic(
        s,
        i
      );
      xt(e, a, f, l);
    } else r && (bc(e, a, r, l), o[t] = void 0);
  }
}
const Tc = /(Once|Passive|Capture)$/, Ec = /^on:?(?:Once|Passive|Capture)$/;
function wc(e) {
  let t, n;
  for (; (n = e.match(Tc)) && !Ec.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Wt(e.slice(2)), t];
}
let Bs = 0;
const Sc = /* @__PURE__ */ Promise.resolve(), Ac = () => Bs || (Sc.then(() => Bs = 0), Bs = Date.now());
function Ic(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (W(i)) {
      const o = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        o.call(s), s._stopped = !0;
      };
      const r = i.slice(), a = [s];
      for (let l = 0; l < r.length && !s._stopped; l++) {
        const f = r[l];
        f && dt(
          f,
          t,
          5,
          a
        );
      }
    } else
      dt(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Ac(), n;
}
const co = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Cc = (e, t, n, s, i, o) => {
  const r = i === "svg";
  t === "class" ? pc(e, s, r) : t === "style" ? _c(e, n, s) : vs(t) ? ys(t) || xc(e, t, n, s, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Mc(e, t, s, r)) ? (ao(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ro(e, t, s, r, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Pc(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Te(s))) ? ao(e, Ze(t), s, o, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ro(e, t, s, r));
};
function Mc(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && co(t) && re(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return co(t) && Te(n) ? !1 : t in e;
}
function Pc(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Ze(t);
  return Array.isArray(n) ? n.some((i) => Ze(i) === s) : Object.keys(n).some((i) => Ze(i) === s);
}
const $t = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return W(t) ? (n) => ss(t, n) : t;
};
function Nc(e) {
  e.target.composing = !0;
}
function uo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const De = /* @__PURE__ */ Symbol("_assign"), Wn = /* @__PURE__ */ Symbol("_initialValue");
function Hs(e, t, n) {
  return t && (e = e.trim()), n && (e = xs(e)), e;
}
const oe = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Wn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Wn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[De] = $t(i);
    const o = s || i.props && i.props.type === "number";
    xt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[De](Hs(e.value, n, o));
    }), (n || o) && xt(e, "change", () => {
      e.value = Hs(e.value, n, o);
    }), t || (xt(e, "compositionstart", Nc), xt(e, "compositionend", uo), xt(e, "change", uo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", o = e[Wn];
    delete e[Wn], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[De](Hs(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: o } }, r) {
    if (e[De] = $t(r), e.composing) return;
    const a = (o || e.type === "number") && !/^0\d/.test(e.value) ? xs(e.value) : e.value, l = t ?? "";
    if (a === l)
      return;
    const f = e.getRootNode();
    (f instanceof Document || f instanceof ShadowRoot) && f.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l);
  }
}, ci = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[De] = $t(n), xt(e, "change", () => {
      const s = e._modelValue, i = cn(e), o = e.checked, r = e[De];
      if (W(s)) {
        const a = xi(s, i), l = a !== -1;
        if (o && !l)
          r(s.concat(i));
        else if (!o && l) {
          const f = [...s];
          f.splice(a, 1), r(f);
        }
      } else if (un(s)) {
        const a = new Set(s);
        o ? a.add(i) : a.delete(i), r(a);
      } else
        r($r(e, o));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: fo,
  beforeUpdate(e, t, n) {
    e[De] = $t(n), fo(e, t, n);
  }
};
function fo(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (W(t))
    i = xi(t, s.props.value) > -1;
  else if (un(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = Vt(t, $r(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const Rc = {
  created(e, { value: t }, n) {
    e.checked = Vt(t, n.props.value), e[De] = $t(n), xt(e, "change", () => {
      e[De](cn(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, s) {
    e[De] = $t(s), t !== n && (e.checked = Vt(t, s.props.value));
  }
}, ve = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, xt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? xs(cn(o)) : cn(o)
      );
      e[De](
        e.multiple ? un(e._modelValue) ? new Set(i) : i : i[0]
      ), e._assigning = !0, cr(() => {
        e._assigning = !1;
      });
    }), e[De] = $t(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    po(e, t);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[De] = $t(n);
  },
  updated(e, { value: t }) {
    e._assigning || po(e, t);
  }
};
function po(e, t) {
  const n = e.multiple, s = W(t);
  if (!(n && !s && !un(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], a = cn(r);
      if (n)
        if (s) {
          const l = typeof a;
          l === "string" || l === "number" ? r.selected = t.some((f) => String(f) === String(a)) : r.selected = xi(t, a) > -1;
        } else
          r.selected = t.has(a);
      else if (Vt(cn(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function cn(e) {
  return "_value" in e ? e._value : e.value;
}
function $r(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ks = {
  created(e, t, n) {
    Jn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Jn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    Jn(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    Jn(e, t, n, s, "updated");
  }
};
function Vc(e, t) {
  switch (e) {
    case "SELECT":
      return ve;
    case "TEXTAREA":
      return oe;
    default:
      switch (t) {
        case "checkbox":
          return ci;
        case "radio":
          return Rc;
        default:
          return oe;
      }
  }
}
function Jn(e, t, n, s, i) {
  const r = Vc(
    e.tagName,
    n.props && n.props.type
  )[i];
  r && r(e, t, n, s);
}
const kc = /* @__PURE__ */ tt({ patchProp: Cc }, dc);
let mo;
function Oc() {
  return mo || (mo = Hl(kc));
}
const Lc = ((...e) => {
  const t = Oc().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = jc(s);
    if (!i) return;
    const o = t._component;
    !re(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const r = n(i, !1, $c(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), r;
  }, t;
});
function $c(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function jc(e) {
  return Te(e) ? document.querySelector(e) : e;
}
const Gc = "tavern_multi_tts_cache", We = "audio_cache", Dc = 1, ho = 100, go = 50 * 1024 * 1024;
function _o(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function Fc(e) {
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
async function Uc(e) {
  const t = Fc(e), n = JSON.stringify(t);
  if (Object.keys(t).some((i) => /api[_-]?key|authorization|token|secret|password/i.test(i)))
    throw new Error("音频缓存键不得包含密钥字段");
  const s = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n));
  return [...new Uint8Array(s)].map((i) => i.toString(16).padStart(2, "0")).join("");
}
function Bc() {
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
function Hc(e, t) {
  let n = null, s = null, i = 0;
  function o(a) {
    n = a, a.onversionchange = () => {
      a.close(), n === a && (n = null);
    };
    const l = a.onclose;
    return a.onclose = (f) => {
      n === a && (n = null), typeof l == "function" && l.call(a, f);
    }, a;
  }
  async function r() {
    return n || (s ? await s : (s = new Promise((a, l) => {
      const f = e.open(t, Dc);
      i += 1, f.onupgradeneeded = () => {
        const d = f.result;
        d.objectStoreNames.contains(We) || d.createObjectStore(We, { keyPath: "key" });
      }, f.onsuccess = () => a(o(f.result)), f.onerror = () => l(f.error ?? Error("IndexedDB 打开失败"));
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
function Kc(e, t) {
  const n = Hc(e, t);
  async function s() {
    return await n.getDb();
  }
  return {
    async get(i) {
      const o = await s();
      return await new Promise((r, a) => {
        const f = o.transaction(We, "readonly").objectStore(We).get(i);
        f.onsuccess = () => r(f.result), f.onerror = () => a(f.error ?? Error("读取缓存失败"));
      });
    },
    async put(i) {
      const o = await s();
      await new Promise((r, a) => {
        const l = o.transaction(We, "readwrite");
        l.objectStore(We).put(i), l.oncomplete = () => r(), l.onerror = () => a(l.error ?? Error("写入缓存失败"));
      });
    },
    async delete(i) {
      const o = await s();
      await new Promise((r, a) => {
        const l = o.transaction(We, "readwrite");
        l.objectStore(We).delete(i), l.oncomplete = () => r(), l.onerror = () => a(l.error ?? Error("删除缓存失败"));
      });
    },
    async clear() {
      const i = await s();
      await new Promise((o, r) => {
        const a = i.transaction(We, "readwrite");
        a.objectStore(We).clear(), a.oncomplete = () => o(), a.onerror = () => r(a.error ?? Error("清空缓存失败"));
      });
    },
    async getAll() {
      const i = await s();
      return await new Promise((o, r) => {
        const l = i.transaction(We, "readonly").objectStore(We).openCursor(), f = [];
        l.onsuccess = () => {
          const d = l.result;
          if (!d) {
            o(f);
            return;
          }
          f.push(d.value), d.continue();
        }, l.onerror = () => r(l.error ?? Error("读取缓存记录失败"));
      });
    }
  };
}
async function zc(e) {
  const t = await e.getAll();
  let n = t.reduce((o, r) => o + (r.blob?.size ?? 0), 0);
  if (t.length <= ho && n <= go)
    return;
  const s = [...t].sort((o, r) => o.created_at - r.created_at);
  let i = t.length;
  for (const o of s) {
    if (i <= ho && n <= go)
      break;
    await e.delete(o.key), i -= 1, n -= o.blob?.size ?? 0;
  }
}
function Wc(e) {
  const t = e?.backend === "memory" ? Bc() : Kc(
    e?.indexedDB ?? indexedDB,
    e?.dbName ?? Gc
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
      }), await zc(t);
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
const Ms = Wc({
  backend: typeof indexedDB > "u" ? "memory" : "indexeddb"
});
function Jc(e) {
  return Ms.get(e);
}
function Xc(e, t) {
  return Ms.set(e, t);
}
function jr() {
  return Ms.clear();
}
function Yc() {
  return Ms.stats();
}
let Pt = null, os = null;
function Gr() {
  Pt && (Pt.pause(), os?.());
}
function Dr(e, t, n, s, i) {
  const o = URL.createObjectURL(e), r = new Audio(o);
  let a = "paused";
  const l = () => {
    URL.revokeObjectURL(o), Pt === r && (Pt = null, os = null);
  }, f = () => {
    Pt && Pt !== r && (Pt.pause(), os?.()), Pt = r, os = l;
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
    f();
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
function Fr(e) {
  return [...e].map((n) => n.charCodeAt(0) < 32 || '<>:"/\\|?*'.includes(n) ? "_" : n).join("").trim() || "audio.mp3";
}
function Zc(e, t, n = "mp3") {
  return Fr(`tavern_multi_tts_${e}_${t}.${n}`);
}
function Ur(e, t) {
  const n = Fr(t), s = URL.createObjectURL(e), i = URL.revokeObjectURL.bind(URL), o = document.createElement("a");
  o.href = s, o.download = n, document.body.appendChild(o), o.click(), o.remove(), window.setTimeout(() => i(s), 0);
}
const Qc = "Tavern Multi-TTS", zs = "tavern_multi_tts", qc = "1.0.0", Ws = "tavern-multi-tts-root", Ce = "[Tavern Multi-TTS]", fs = ["ZH", "EN", "JA", "AR", "ES"], ki = ["s3-pro-free", "s3-pro", "drama-3"], Br = 4, Hr = [
  "speech-02-hd",
  "speech-02-turbo",
  "speech-2.8-hd",
  "speech-2.8-turbo",
  "speech-2.6-hd",
  "speech-2.6-turbo"
], Kr = [
  "<VOICE_RULE>",
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  "char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。",
  "不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。",
  "可在台词内自然穿插以下英文圆括号语气词（克制使用，禁止使用表外括号词）：",
  "(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)",
  '示例：<say char="角色名">(laughs)你好呀！</say>',
  "</VOICE_RULE>"
].join(`
`), zr = [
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
`), Wr = [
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
`), eu = [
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
], tu = [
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
], nu = [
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
], Ps = {
  minimax: ["characterMappings", "characterMappingPresets"],
  local_gsvi: ["gsviCharacterMappings", "gsviCharacterMappingPresets"],
  index_tts: ["indexTtsCharacterMappings", "indexTtsCharacterMappingPresets"],
  fish_audio: ["fishAudioCharacterMappings", "fishAudioCharacterMappingPresets"]
}, Jr = Object.keys(Ps), It = {
  schemaVersion: Br,
  cardPresetBindings: { minimax: {}, local_gsvi: {}, index_tts: {}, fish_audio: {} },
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
  injectTemplate: Kr,
  indexTtsInjectTemplate: zr,
  fishAudioInjectTemplate: Wr
};
function et(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function q(e, t) {
  return typeof e == "string" ? e : t;
}
function Js(e, t, n) {
  const s = q(e, t) || t;
  return n.includes(s) ? t : s;
}
function Xs(e, t) {
  return typeof e == "boolean" ? e : t;
}
function je(e, t, n, s, i = !1) {
  const o = typeof e == "number" ? e : Number(e);
  if (!Number.isFinite(o))
    return s;
  const r = i ? Math.round(o) : o;
  return Math.min(n, Math.max(t, r));
}
function su(e) {
  return e === "minimax" || e === "local_gsvi" || e === "index_tts" || e === "fish_audio" ? e : "minimax";
}
function Xr(e) {
  return fs.find((t) => t === e) ?? It.indexTtsLanguage;
}
function iu(e) {
  return e === "s2.1-pro-free" ? "s3-pro-free" : e === "s2.1-pro" ? "s3-pro" : ki.find((t) => t === e) ?? It.fishAudioModel;
}
function ou(e) {
  return e === "beijing" ? "beijing" : "international";
}
function ru(e) {
  return Hr.includes(String(e)) ? e : It.model;
}
function au(e) {
  return e === "manual" || e === "auto_first_n" || e === "auto_all" ? e : It.prefetchMode;
}
function lu(e) {
  return e === "user" || e === "assistant" || e === "system" ? e : It.injectRole;
}
function cu(e) {
  return e === "zh" || e === "en" || e === "ja" ? e : It.testLanguage;
}
function uu(e) {
  return e === "wav" ? "wav" : "mp3";
}
function Yr(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    characterName: q(t.characterName, "").trim(),
    minimaxVoiceId: q(t.minimaxVoiceId, "").trim()
  })).filter((t) => t.characterName || t.minimaxVoiceId) : [];
}
function du(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    name: q(t.name, "").trim(),
    mappings: Yr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Zr(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    characterName: q(t.characterName, "").trim(),
    gsviVoiceId: q(t.gsviVoiceId, "").trim(),
    gsviLanguage: q(t.gsviLanguage, "").trim(),
    gsviEmotion: q(t.gsviEmotion, "").trim()
  })).filter((t) => t.characterName || t.gsviVoiceId) : [];
}
function fu(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    name: q(t.name, "").trim(),
    mappings: Zr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Qr(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    characterName: q(t.characterName, "").trim(),
    indexTtsVoiceId: q(t.indexTtsVoiceId, "").trim(),
    indexTtsLanguage: Xr(t.indexTtsLanguage)
  })).filter((t) => t.characterName || t.indexTtsVoiceId) : [];
}
function pu(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    name: q(t.name, "").trim(),
    mappings: Qr(t.mappings)
  })).filter((t) => t.name) : [];
}
function qr(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    characterName: q(t.characterName, "").trim(),
    fishAudioReferenceId: q(t.fishAudioReferenceId, "").trim()
  })).filter((t) => t.characterName || t.fishAudioReferenceId) : [];
}
function mu(e) {
  return Array.isArray(e) ? e.filter(et).map((t) => ({
    name: q(t.name, "").trim(),
    mappings: qr(t.mappings)
  })).filter((t) => t.name) : [];
}
function hu(e, t) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function en(e) {
  const t = [];
  if (et(e))
    for (const [n, s] of Object.entries(e)) {
      const i = n.trim(), o = q(s, "").trim();
      o && /^(?:group|char|char_name):\S/.test(i) && t.push([i, o]);
    }
  return Object.fromEntries(t);
}
function Tt(e) {
  const t = et(e) ? e : {}, n = et(t.cardPresetBindings) ? t.cardPresetBindings : {};
  return {
    schemaVersion: Br,
    cardPresetBindings: {
      minimax: en(n.minimax),
      local_gsvi: en(n.local_gsvi),
      index_tts: en(n.index_tts),
      fish_audio: en(n.fish_audio)
    },
    enabled: Xs(t.enabled, It.enabled),
    ttsEngine: su(t.ttsEngine),
    apiKey: q(t.apiKey, ""),
    groupId: q(t.groupId, ""),
    voiceId: q(t.voiceId, ""),
    voiceCatalogSelectedId: q(t.voiceCatalogSelectedId, ""),
    minimaxRegion: ou(t.minimaxRegion),
    testLanguage: cu(t.testLanguage),
    model: ru(t.model),
    speed: je(t.speed, 0.5, 2, 1),
    vol: je(t.vol, 0, 10, 1),
    requestTimeoutMs: je(t.requestTimeoutMs, 1e3, 3e4, 15e3, !0),
    maxConcurrency: je(t.maxConcurrency, 1, 10, 3, !0),
    prefetchMode: au(t.prefetchMode),
    prefetchFirstCount: je(t.prefetchFirstCount, 1, 10, 2, !0),
    localGsviBaseUrl: q(t.localGsviBaseUrl, ""),
    localGsviAuthToken: q(t.localGsviAuthToken, ""),
    localGsviModel: q(t.localGsviModel, ""),
    localGsviFormat: uu(t.localGsviFormat),
    localGsviUseReferenceAudio: Xs(t.localGsviUseReferenceAudio, !1),
    localGsviCharacter: q(t.localGsviCharacter, ""),
    localGsviLanguage: q(t.localGsviLanguage, "ja"),
    localGsviEmotion: q(t.localGsviEmotion, ""),
    localGsviReferenceText: q(t.localGsviReferenceText, ""),
    localGsviTopK: je(t.localGsviTopK, 1, 200, 20, !0),
    localGsviTopP: je(t.localGsviTopP, 0, 1, 0.7),
    localGsviTemperature: je(t.localGsviTemperature, 0, 2, 0.7),
    localGsviTextLang: q(t.localGsviTextLang, "多语种混合"),
    localGsviTextSplitMethod: q(t.localGsviTextSplitMethod, "按标点符号切"),
    localGsviBatchSize: je(t.localGsviBatchSize, 1, 8, 1, !0),
    characterMappings: Yr(t.characterMappings),
    characterMappingPresets: du(t.characterMappingPresets),
    gsviCharacterMappings: Zr(t.gsviCharacterMappings),
    gsviCharacterMappingPresets: fu(t.gsviCharacterMappingPresets),
    indexTtsBaseUrl: q(t.indexTtsBaseUrl, It.indexTtsBaseUrl),
    indexTtsVoiceId: q(t.indexTtsVoiceId, ""),
    indexTtsLanguage: Xr(t.indexTtsLanguage),
    indexTtsCharacterMappings: Qr(t.indexTtsCharacterMappings),
    indexTtsCharacterMappingPresets: pu(t.indexTtsCharacterMappingPresets),
    indexTtsDurationFactor: je(t.indexTtsDurationFactor, 0.5, 2, 1),
    indexTtsEmoWeight: je(t.indexTtsEmoWeight, 0, 1, 0.8),
    fishAudioApiKey: q(t.fishAudioApiKey, ""),
    fishAudioModel: iu(t.fishAudioModel),
    fishAudioReferenceId: q(t.fishAudioReferenceId, ""),
    fishAudioSpeed: je(t.fishAudioSpeed, 0.5, 2, 1),
    fishAudioVolume: hu(t.fishAudioVolume, 0),
    fishAudioCharacterMappings: qr(t.fishAudioCharacterMappings),
    fishAudioCharacterMappingPresets: mu(
      t.fishAudioCharacterMappingPresets
    ),
    injectEnabled: Xs(t.injectEnabled, !0),
    injectDepth: je(t.injectDepth, 0, 50, 1, !0),
    injectRole: lu(t.injectRole),
    injectTemplate: Js(
      t.injectTemplate,
      Kr,
      eu
    ),
    indexTtsInjectTemplate: Js(
      t.indexTtsInjectTemplate,
      zr,
      tu
    ),
    fishAudioInjectTemplate: Js(
      t.fishAudioInjectTemplate,
      Wr,
      nu
    )
  };
}
function Nt(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function gu(e, t) {
  return e.enabled !== t.enabled || e.injectEnabled !== t.injectEnabled || e.injectDepth !== t.injectDepth || e.injectRole !== t.injectRole || e.injectTemplate !== t.injectTemplate || e.indexTtsInjectTemplate !== t.indexTtsInjectTemplate || e.fishAudioInjectTemplate !== t.fishAudioInjectTemplate || e.ttsEngine !== t.ttsEngine || !Nt(e.characterMappings, t.characterMappings) || !Nt(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Nt(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Nt(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function _u(e, t) {
  return e.enabled !== t.enabled || e.ttsEngine !== t.ttsEngine || !Nt(e.characterMappings, t.characterMappings) || !Nt(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Nt(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Nt(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function vu(e, t) {
  return {
    syncInjection: gu(e, t),
    refreshDecorations: _u(e, t)
  };
}
function yu(e, t, n = {}) {
  let s = !1, i = !1, o = null, r = null, a = null;
  function l() {
    return Tt(e.readRawSettings());
  }
  function f() {
    const C = l();
    return e.writeSettings(C), C;
  }
  function d() {
    if (s)
      return !0;
    const C = document.getElementById(Ws);
    C && C.remove();
    const S = e.findSettingsRoot();
    return S ? (a = document.createElement("div"), a.id = Ws, a.dataset.tavernMultiTts = "settings", S.appendChild(a), t.mount(a, l()), r = e.onPageHide(() => {
      g({ removeSettings: !1 });
    }), s = !0, n.startRuntime?.(), console.info(`${Ce} settings panel mounted`), !0) : !1;
  }
  function g(C) {
    n.stopRuntime?.(), n.stopPlayback?.(), o?.(), o = null, i = !1, r?.(), r = null, t.unmount(), (a ?? document.getElementById(Ws))?.remove(), a = null, s = !1, C.removeSettings && e.removeSettings();
  }
  function y() {
    s || i || (f(), !d() && (i = !0, o = e.onAppReady(() => {
      const C = i;
      i = !1;
      const S = o;
      o = null, S?.(), C && (d() || console.error(
        `${Ce} 未找到扩展设置容器 (#extensions_settings2 / #extensions_settings)，无法挂载设置面板`
      ));
    })));
  }
  function E(C) {
    const S = l();
    S.enabled = C, e.writeSettings(S), n.syncInjection?.(), n.refreshDecorations?.();
  }
  function R(C) {
    const S = l();
    S.injectEnabled = C, e.writeSettings(S), n.syncInjection?.();
  }
  return {
    activate: y,
    disable() {
      g({ removeSettings: !1 }), console.info(`${Ce} disabled`);
    },
    destroy() {
      g({ removeSettings: !1 });
    },
    install() {
      f();
    },
    clean() {
      return g({ removeSettings: !0 }), console.info(`${Ce} settings cleaned`), n.clearCache?.();
    },
    delete() {
      return g({ removeSettings: !0 }), console.info(`${Ce} deleted`), n.clearCache?.();
    },
    syncChatTarget(C, S) {
      s && (S && e.writeSettings(S), t.syncChatTarget?.(C, S));
    },
    updateSettings(C) {
      const S = l();
      e.writeSettings(Tt(C));
      const j = vu(S, l());
      j.syncInjection && n.syncInjection?.(), j.refreshDecorations && n.refreshDecorations?.();
    },
    setEnabled: E,
    setInjectEnabled: R,
    isActive() {
      return s;
    }
  };
}
function bu() {
  return document.querySelector("#extensions_settings2") ?? document.querySelector("#extensions_settings");
}
class O extends Error {
  code;
  status;
  constructor(t, n, s) {
    super(t), this.name = "TtsRequestError", this.code = n, this.status = s;
  }
}
function ea(e) {
  return e instanceof O;
}
function xu(e) {
  return new O(`请求超时（${e}ms），请检查网络或增大超时时间`, "timeout");
}
function Tu() {
  return new O("请求已取消", "cancelled");
}
async function wt(e, t, n, s) {
  const i = new AbortController();
  let o = !1, r = !1, a = null;
  const l = () => {
    r || (r = !0, clearTimeout(d), g?.removeEventListener("abort", y));
  }, f = () => o && !g?.aborted ? xu(s) : Tu(), d = setTimeout(() => {
    o = !0, i.abort("timeout");
  }, s), g = n.signal, y = () => {
    i.abort(g?.reason ?? "cancelled");
  };
  g && (g.aborted ? i.abort(g.reason ?? "cancelled") : g.addEventListener("abort", y, { once: !0 }));
  const E = () => {
    a?.(f());
  };
  i.signal.addEventListener("abort", E);
  const R = () => new Promise((S, j) => {
    if (i.signal.aborted) {
      j(f());
      return;
    }
    a = j;
  }), C = async (S) => {
    try {
      return await Promise.race([S, R()]);
    } catch (j) {
      throw j instanceof O ? j : i.signal.aborted ? f() : j;
    } finally {
      l(), i.signal.removeEventListener("abort", E);
    }
  };
  try {
    const S = await Promise.race([
      e(t, {
        ...n,
        signal: i.signal
      }),
      R()
    ]);
    return {
      ok: S.ok,
      status: S.status,
      statusText: S.statusText,
      headers: S.headers,
      text: () => C(S.text()),
      async json() {
        const j = await C(S.text());
        try {
          return JSON.parse(j);
        } catch {
          throw new O(
            "服务返回的不是合法 JSON，请检查地址或稍后重试",
            "invalid_json"
          );
        }
      },
      blob: () => C(S.blob()),
      close: l
    };
  } catch (S) {
    throw l(), i.signal.removeEventListener("abort", E), S instanceof O ? S : i.signal.aborted ? f() : S;
  }
}
function rn(e, t) {
  return `${e.replace(/\/+$/, "")}${t.startsWith("/") ? "" : "/"}${t}`;
}
function Eu(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function wu(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
const Su = /api[_-]?key|authorization|token|secret|cookie|password/i;
function ps(e) {
  if (typeof e == "string")
    return e.length > 80 ? `${e.slice(0, 80)}…(len=${e.length})` : e;
  if (Array.isArray(e))
    return e.map((n) => ps(n));
  if (!e || typeof e != "object")
    return e;
  const t = {};
  for (const [n, s] of Object.entries(e)) {
    if (Su.test(n)) {
      t[n] = "[redacted]";
      continue;
    }
    if (n === "text" || n === "input" || n === "referenceText" || n === "reference_text") {
      t[n] = typeof s == "string" ? `[text len=${s.length}]` : "[text]";
      continue;
    }
    t[n] = ps(s);
  }
  return t;
}
function Ns(e, t, n) {
  if (n === void 0) {
    console.info(`${Ce} [${e}] ${t}`);
    return;
  }
  console.info(`${Ce} [${e}] ${t}`, ps(n));
}
function ms(e, t, n) {
  if (n === void 0) {
    console.warn(`${Ce} [${e}] ${t}`);
    return;
  }
  console.warn(`${Ce} [${e}] ${t}`, ps(n));
}
const ta = "IndexTTS-2.5", ui = "indextts", di = "1", fi = "2.5";
function On(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Au(e) {
  return fs.includes(String(e));
}
function Iu(e) {
  const t = {
    model: ta,
    input: e.text,
    voice: e.voiceId.trim(),
    response_format: "wav",
    language: e.language,
    duration_factor: e.durationFactor,
    emo_weight: e.emoWeight
  };
  return e.emotion && Object.keys(e.emotion).length > 0 && (t.emotion = e.emotion), t;
}
function Cu(e) {
  if (!e.baseUrl.trim())
    throw new O("请先填写 IndexTTS 服务地址", "config");
  if (!e.voiceId.trim())
    throw new O("请先选择 IndexTTS 音色预设", "config");
  if (!Au(e.language))
    throw new O("IndexTTS 语言必须是 ZH、EN、JA、AR 或 ES", "config");
  if (!e.text.trim())
    throw new O("IndexTTS 合成文本为空", "config");
}
function Mu(e) {
  return (e ?? "").split(";")[0]?.trim().toLowerCase() === "audio/wav";
}
function Pu(e, t) {
  if (On(e) && On(e.error)) {
    const n = typeof e.error.code == "string" ? e.error.code.trim() : "", s = typeof e.error.message == "string" ? e.error.message.trim() : "";
    if (n || s)
      return new O(
        `IndexTTS 请求失败：code=${n || "unknown"}, message=${s || "（无消息）"}`,
        "http",
        t
      );
  }
  return new O(`IndexTTS 请求失败：HTTP ${t}`, "http", t);
}
async function Ys(e) {
  try {
    const t = await e.text();
    try {
      return Pu(JSON.parse(t), e.status);
    } catch {
      return new O(
        `IndexTTS 请求失败：HTTP ${e.status}`,
        "http",
        e.status
      );
    }
  } catch (t) {
    return t instanceof O ? new O(
      `IndexTTS 请求失败：HTTP ${e.status}`,
      "http",
      e.status
    ) : new O(
      `IndexTTS 请求失败：HTTP ${e.status}`,
      "http",
      e.status
    );
  }
}
function Nu(e) {
  return e.service !== ui ? `IndexTTS 健康检查失败：服务名无效（期望 ${ui}）` : e.api_version !== di ? `IndexTTS 健康检查失败：API 版本不匹配（期望 ${di}）` : e.model_version !== fi ? `IndexTTS 健康检查失败：模型版本不匹配（期望 ${fi}）` : e.model_loaded !== !0 ? "IndexTTS 服务在线，但模型尚未加载。请先在服务端加载模型后再试。" : e.ok !== !0 ? "IndexTTS 服务报告未就绪" : "IndexTTS 健康检查响应结构无效";
}
function Ru(e) {
  return On(e) ? e.ok === !0 && e.service === ui && e.api_version === di && e.model_version === fi && e.model_loaded === !0 ? { ok: !0, message: "IndexTTS 服务在线，模型已加载（IndexTTS-2.5）" } : { ok: !1, message: Nu(e) } : { ok: !1, message: "IndexTTS 健康检查响应结构无效" };
}
function Vu(e) {
  if (!On(e) || !Array.isArray(e.voices))
    throw new O("IndexTTS 音色列表结构无效：缺少 voices 数组", "invalid_json");
  return e.voices.map((t, n) => {
    if (!On(t) || typeof t.id != "string" || !t.id.trim())
      throw new O(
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
function ku(e) {
  return e instanceof O ? { ok: !1, message: e.message } : {
    ok: !1,
    message: "无法连接 IndexTTS 服务。请确认服务已启动，并检查地址是否正确。"
  };
}
function Ou(e) {
  const t = fetch;
  return {
    id: "index_tts",
    async checkHealth(n) {
      if (n.engine !== "index_tts")
        throw new O("IndexTTS 适配器收到了错误的引擎请求", "config");
      const s = n.baseUrl.trim();
      if (!s)
        return { ok: !1, message: "请先填写 IndexTTS 服务地址" };
      try {
        const i = await wt(
          t,
          rn(s, "/v1/health"),
          { method: "GET", signal: n.signal },
          n.timeoutMs
        );
        if (!i.ok)
          throw await Ys(i);
        const o = await i.json();
        return Ru(o);
      } catch (i) {
        return ku(i);
      }
    },
    async listVoices(n) {
      if (n.engine !== "index_tts")
        throw new O("IndexTTS 适配器收到了错误的引擎请求", "config");
      const s = n.baseUrl.trim();
      if (!s)
        throw new O("请先填写 IndexTTS 服务地址", "config");
      const i = await wt(
        t,
        rn(s, "/v1/voices"),
        { method: "GET", signal: n.signal },
        n.timeoutMs
      );
      if (!i.ok)
        throw await Ys(i);
      return Vu(await i.json());
    },
    async synthesize(n) {
      if (n.engine !== "index_tts")
        throw new O("IndexTTS 适配器收到了错误的引擎请求", "config");
      Cu(n);
      const s = Iu(n), i = rn(n.baseUrl.trim(), "/v1/audio/speech");
      Ns("index_tts", "synthesize", {
        url: i,
        voiceId: s.voice,
        language: s.language,
        model: s.model,
        durationFactor: s.duration_factor,
        emoWeight: s.emo_weight,
        emotion: s.emotion ? Object.keys(s.emotion) : void 0,
        text: n.text
      });
      const o = await wt(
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
        throw await Ys(o);
      const r = o.headers.get("content-type");
      if (!Mu(r))
        throw o.close(), new O(
          `IndexTTS 合成失败：响应类型不是 audio/wav（当前：${r || "缺失"}）`,
          "missing_audio",
          o.status
        );
      const a = await o.blob();
      if (!a || a.size <= 0)
        throw new O("IndexTTS 合成失败：返回的音频为空", "missing_audio");
      return a;
    }
  };
}
const na = "https://api.fish.audio", Lu = `${na}/model`, sa = `${na}/v1/tts`, vo = "无法连接 Fish Audio 服务，请检查网络或代理", $u = /* @__PURE__ */ new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/mpeg3",
  "audio/x-mpeg",
  "audio/x-mpeg-3"
]), ju = /* @__PURE__ */ new Set([
  "training",
  "failed",
  "deleted",
  "disabled",
  "unavailable"
]);
function Gu(e) {
  return ki.some((t) => t === e);
}
function pi(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Oi(e) {
  return e.trim().replace(/^Bearer\s+/i, "").trim();
}
function Du(e) {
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
function Fu() {
  return `${Lu}?self=true&page_size=100&page_number=1`;
}
function Uu(e) {
  if (!Oi(e.apiKey))
    throw new O("请先填写 Fish Audio API Key", "config");
  if (!Gu(e.model))
    throw new O("Fish Audio 仅支持 S3 Pro Free、S3 Pro 或 Drama 3", "config");
  if (!e.referenceId.trim())
    throw new O("请先填写 Fish Audio 音色模型 ID", "config");
  if (!e.text.trim())
    throw new O("Fish Audio 合成文本为空", "config");
  if (!Number.isFinite(e.speed) || e.speed < 0.5 || e.speed > 2)
    throw new O("Fish Audio 语速必须在 0.5 到 2.0 之间", "config");
  if (!Number.isFinite(e.volume))
    throw new O("Fish Audio 音量必须是有限数字", "config");
}
function Bu(e, t) {
  return e === 401 ? "API Key 无效" : e === 402 ? "余额或套餐不可用" : e === 404 ? t === "synthesize" ? "reference_id 不存在" : "模型列表接口不存在" : e === 422 ? "请求参数错误" : e === 429 ? "请求频率限制" : e >= 500 ? "Fish Audio 服务异常" : `HTTP ${e}`;
}
async function Hu(e, t) {
  let n;
  try {
    n = await e.json();
  } catch (i) {
    if (i instanceof O && i.code !== "invalid_json") throw i;
    return "";
  }
  if (!pi(n)) return "";
  const s = [n.message, n.detail].find((i) => typeof i == "string" && !!i.trim())?.trim();
  return !s || s.includes(Oi(t.apiKey)) || t.text.trim() && s.includes(t.text.trim()) || /authorization|bearer|api[_ -]?key|token|cookie|password|secret|https?:|[\r\n<>]/i.test(s) ? "" : s.length > 160 ? `${s.slice(0, 160)}…` : s;
}
function Ku(e) {
  if (!pi(e) || !Array.isArray(e.items))
    throw new O("Fish Audio 模型列表结构无效：缺少 items 数组", "invalid_json");
  const t = [];
  for (const n of e.items) {
    if (!pi(n) || typeof n._id != "string" || !n._id.trim() || typeof n.type == "string" && n.type !== "tts" || typeof n.state == "string" && ju.has(n.state) || n.dmca_taken_down === !0 || n.pvc_release_state === "retiring")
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
function zu(e) {
  const t = (e ?? "").split(";")[0]?.trim().toLowerCase();
  return $u.has(t);
}
function Wu(e) {
  const t = fetch;
  async function n(i, o, r) {
    const a = Oi(i.apiKey);
    if (!a)
      throw new O("请先填写 Fish Audio API Key", "config");
    const l = `Bearer ${a}`, f = o === "models", d = f ? { method: "GET", headers: { Authorization: l, Accept: "application/json" } } : {
      method: "POST",
      headers: {
        Authorization: l,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        model: i.model
      },
      body: JSON.stringify(Du(i))
    };
    let g;
    try {
      if (g = await wt(
        t,
        f ? Fu() : sa,
        { ...d, signal: i.signal },
        i.timeoutMs
      ), !g.ok) {
        const y = await Hu(g, i), E = Bu(g.status, o);
        throw new O(
          `Fish Audio 请求失败：${E}${y ? `（${y}）` : ""}`,
          "http",
          g.status
        );
      }
      return await r(g);
    } catch (y) {
      throw y instanceof O ? y : new O(vo, "http");
    } finally {
      g?.close();
    }
  }
  function s(i) {
    return n(
      i,
      "models",
      async (o) => Ku(await o.json())
    );
  }
  return {
    id: "fish_audio",
    async checkHealth(i) {
      if (i.engine !== "fish_audio")
        throw new O("Fish Audio 适配器收到了错误的引擎请求", "config");
      try {
        return { ok: !0, message: `Fish Audio 服务在线，可用音色模型 ${(await s(i)).length} 个` };
      } catch (o) {
        return {
          ok: !1,
          message: o instanceof O ? o.message : vo
        };
      }
    },
    async listVoices(i) {
      if (i.engine !== "fish_audio")
        throw new O("Fish Audio 适配器收到了错误的引擎请求", "config");
      return s(i);
    },
    async synthesize(i) {
      if (i.engine !== "fish_audio")
        throw new O("Fish Audio 适配器收到了错误的引擎请求", "config");
      return Uu(i), Ns("fish_audio", "synthesize", {
        model: i.model,
        speed: i.speed,
        volume: i.volume,
        text: i.text
      }), n(i, "synthesize", async (o) => {
        if (!zu(o.headers.get("content-type")))
          throw new O(
            "Fish Audio 合成失败：响应类型不是 MP3 音频",
            "missing_audio",
            o.status
          );
        const r = await o.blob();
        if (!r || r.size <= 0)
          throw new O("Fish Audio 合成失败：返回的音频为空", "missing_audio");
        return new Blob([await r.arrayBuffer()], { type: "audio/mpeg" });
      });
    }
  };
}
const Ju = ["v2", "v3", "v4", "v2Pro"];
function ia(e) {
  const t = e.trim();
  if (!t)
    return { modelName: "", version: "" };
  const n = t.lastIndexOf("|");
  return n < 0 ? { modelName: t, version: "" } : {
    modelName: t.slice(0, n).trim(),
    version: t.slice(n + 1).trim()
  };
}
function Xu(e) {
  const t = e.trim().toLowerCase();
  return t === "v2pro" ? "v2Pro" : t === "v2" || t === "v3" || t === "v4" ? t : e.trim();
}
function Yu(e) {
  const t = e.trim();
  return t ? {
    英文: "英语",
    日文: "日语",
    韩文: "韩语"
  }[t] ?? t : "多语种混合";
}
function Zu(e) {
  const t = ia(e.modelId), n = t.modelName.trim(), s = Xu(t.version) || "v2Pro";
  return {
    url: rn(e.baseUrl.trim(), "/v1/audio/speech"),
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
        text_lang: Yu(e.textLang),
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
function Qu(e) {
  if (!e.baseUrl.trim())
    throw new O("请先填写 Local-GSVI 服务地址", "config");
  if (!e.modelId.trim())
    throw new O("请先填写或选择 Local-GSVI 模型（modelName|version）", "config");
  if (!e.language.trim() || !e.emotion.trim())
    throw new O(
      "GSVI 生成要求映射完整：语种(prompt_lang)/情绪(emotion)不能为空",
      "config"
    );
  if (!ia(e.modelId).modelName)
    throw new O("Local-GSVI 模型格式错误，期望 modelName|version", "config");
  if (!e.text.trim())
    throw new O("Local-GSVI 合成文本为空", "config");
}
function Oe(e) {
  return typeof e == "object" && e !== null;
}
function qu(e) {
  const t = e.replace(/^data:audio\/[a-zA-Z0-9.+-]+;base64,/i, "").trim();
  return t.length >= 16 && /^[A-Za-z0-9+/=\r\n]+$/.test(t);
}
function oa(e) {
  return e.trim().match(/^data:audio\/[a-zA-Z0-9.+-]+;base64,(.+)$/i)?.[1] ?? e.trim();
}
function ed(e) {
  if (!Oe(e))
    return null;
  const t = e, n = Oe(t.data) ? t.data : void 0, s = Oe(t.output) ? t.output : void 0, i = [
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
    if (typeof o == "string" && qu(o))
      return oa(o);
  return null;
}
function td(e) {
  if (!Oe(e))
    return null;
  const t = e, n = Oe(t.data) ? t.data : void 0, s = Oe(t.output) ? t.output : void 0, i = [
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
function nd(e) {
  if (!Oe(e))
    return "";
  const t = Oe(e.error) ? e.error : void 0, n = Oe(e.base_resp) ? e.base_resp : void 0, s = Oe(e.data) ? e.data : void 0, i = [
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
function sd(e) {
  const t = atob(oa(e)), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function Zs(e) {
  const t = e?.trim() ?? "";
  return t ? { Authorization: `Bearer ${t}` } : {};
}
function id(e) {
  const t = fetch;
  async function n(s, i, o, r, a) {
    const l = /^https?:\/\//i.test(i) ? i : rn(s, i);
    let f = !1;
    try {
      f = Eu(s) === new URL(l).origin;
    } catch {
      f = !1;
    }
    const d = await wt(
      t,
      l,
      {
        method: "GET",
        headers: f ? Zs(o) : {},
        signal: a
      },
      r
    );
    if (!d.ok)
      throw new O(`下载 GSVI 输出失败：HTTP ${d.status}`, "http", d.status);
    return await d.blob();
  }
  return {
    id: "local_gsvi",
    async checkHealth(s) {
      if (s.engine !== "local_gsvi")
        throw new O("Local-GSVI 适配器收到了错误的引擎请求", "config");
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
        throw new O("Local-GSVI 适配器收到了错误的引擎请求", "config");
      const i = s.baseUrl.trim();
      if (!i)
        throw new O("请先填写 Local-GSVI 服务地址", "config");
      const o = [];
      for (const r of Ju) {
        const a = rn(i, `/models/${encodeURIComponent(r)}`);
        try {
          const l = await wt(
            t,
            a,
            { method: "GET", headers: Zs(s.authToken), signal: s.signal },
            s.timeoutMs
          );
          if (!l.ok) {
            ms("local_gsvi", `GET /models/${r} failed`, {
              status: l.status
            }), l.close();
            continue;
          }
          const f = await l.json(), d = Oe(f) && Oe(f.models) ? f.models : f;
          if (!Oe(d))
            continue;
          Object.entries(d).forEach(([g, y]) => {
            if (!g || !Oe(y))
              return;
            const E = Object.keys(y).filter(Boolean).sort((C, S) => C.localeCompare(S)), R = {};
            E.forEach((C) => {
              const S = y[C];
              R[C] = Array.isArray(S) ? S.map((j) => String(j).trim()).filter(Boolean) : typeof S == "string" ? [S.trim()].filter(Boolean) : [];
            }), o.push({
              id: `${g}|${r}`,
              name: `${g} [${r}]`,
              source: "gsvi_model",
              language: E.join(","),
              languages: E,
              emotionsByLanguage: R
            });
          });
        } catch (l) {
          if (l instanceof O && l.code === "cancelled")
            throw l;
          ms("local_gsvi", `GET /models/${r} failed`);
        }
      }
      if (o.length === 0)
        throw new O(
          "未在 /models/{v2|v3|v4|v2Pro} 中解析到模型映射，请检查接口返回结构",
          "missing_audio"
        );
      return o.sort((r, a) => r.name.localeCompare(a.name));
    },
    async synthesize(s) {
      if (s.engine !== "local_gsvi")
        throw new O("Local-GSVI 适配器收到了错误的引擎请求", "config");
      Qu(s);
      const i = Zu(s), o = {
        "Content-Type": "application/json",
        ...Zs(s.authToken)
      };
      Ns("local_gsvi", "synthesize", {
        url: i.url,
        model: i.modelName,
        version: i.version,
        text: s.text
      });
      const r = await wt(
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
        throw new O(
          `Local-GSVI 请求失败：HTTP ${r.status}`,
          "http",
          r.status
        );
      if ((r.headers.get("content-type")?.toLowerCase() ?? "").includes("application/json")) {
        const l = await r.json(), f = ed(l);
        if (f)
          return new Blob([Uint8Array.from(sd(f))], {
            type: s.format === "wav" ? "audio/wav" : "audio/mpeg"
          });
        const d = td(l);
        if (d)
          return await n(
            s.baseUrl.trim(),
            d,
            s.authToken ?? "",
            s.timeoutMs,
            s.signal
          );
        throw new O(
          `Local-GSVI 未返回可用音频：${nd(l) || "JSON 响应中未找到音频"}`,
          "missing_audio"
        );
      }
      return await r.blob();
    }
  };
}
const od = {
  international: {
    tts: "https://api.minimaxi.com/v1/t2a_v2",
    voice: "https://api.minimaxi.com/v1/get_voice"
  },
  beijing: {
    tts: "https://api-bj.minimaxi.com/v1/t2a_v2",
    voice: "https://api-bj.minimaxi.com/v1/get_voice"
  }
}, rd = /* @__PURE__ */ new Set([408, 409, 429, 500, 502, 503, 504]), ad = /* @__PURE__ */ new Set([1e3, 1001, 1002, 1039]), yo = 2, ld = "tavern_multi_tts_voice_catalog_v1", cd = 1440 * 60 * 1e3;
function hs(e) {
  return e.replace(/^Bearer\s+/i, "").trim();
}
function mi(e) {
  return e === "beijing" ? "beijing" : "international";
}
function bo(e) {
  return od[mi(e)];
}
function ra(e, t) {
  return `${ld}:${e}:${t.trim()}`;
}
function ud(e) {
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
function xo(e) {
  return `Bearer ${hs(e)}`;
}
function dd(e) {
  const t = e.trim(), n = new Uint8Array(t.length / 2);
  for (let s = 0; s < t.length; s += 2)
    n[s / 2] = Number.parseInt(t.slice(s, s + 2), 16);
  return n;
}
function fd(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function pd(e) {
  const t = e.trim();
  return /^[0-9a-fA-F]+$/.test(t) && t.length % 2 === 0 ? dd(t) : fd(t);
}
function md(e, t) {
  const s = `${t ?? ""} ${e}`.toLowerCase(), i = s.includes("japanese") ? "Japanese" : s.includes("english") ? "English" : s.includes("chinese") ? "Chinese" : s.includes("korean") ? "Korean" : s.includes("french") ? "French" : s.includes("german") ? "German" : s.includes("spanish") ? "Spanish" : "Unknown", o = s.includes("female") || s.includes("女") || s.includes("lady") || s.includes("girl") ? "Female" : s.includes("male") || s.includes("男") || s.includes("man") || s.includes("boy") ? "Male" : "Unknown";
  return { language: i, gender: o };
}
function hd(e, t) {
  const n = t.trim();
  if (!n)
    return null;
  try {
    const s = localStorage.getItem(ra(e, n));
    if (!s)
      return null;
    const i = JSON.parse(s);
    return !i?.expires_at || Date.now() > i.expires_at ? null : i.items ?? null;
  } catch {
    return null;
  }
}
function gd(e, t, n) {
  const s = t.trim();
  if (s)
    try {
      localStorage.setItem(
        ra(e, s),
        JSON.stringify({
          expires_at: Date.now() + cd,
          items: n
        })
      );
    } catch {
      ms("minimax", "voice catalog cache write failed");
    }
}
function _d(e) {
  const t = hs(e.apiKey), n = e.groupId.trim(), s = e.voiceId.trim();
  if (!t || !n || !s)
    throw new O("MiniMax 引擎缺少必要配置：API Key / Group ID / Voice ID", "config");
  if (!e.text.trim())
    throw new O("MiniMax 合成文本为空", "config");
}
function vd(e) {
  return typeof e == "object" && e !== null;
}
function yd(e, t) {
  return rd.has(e) || ad.has(t);
}
function bd(e) {
  const t = fetch;
  return {
    id: "minimax",
    async checkHealth(n) {
      if (n.engine !== "minimax")
        throw new O("MiniMax 适配器收到了错误的引擎请求", "config");
      if (!hs(n.apiKey))
        return { ok: !1, message: "请先填写 MiniMax API Key" };
      try {
        return await this.listVoices({ ...n, forceRefresh: !0 }), { ok: !0, message: "MiniMax 服务可用" };
      } catch (i) {
        return { ok: !1, message: i instanceof Error ? i.message : String(i) };
      }
    },
    async listVoices(n) {
      if (n.engine !== "minimax")
        throw new O("MiniMax 适配器收到了错误的引擎请求", "config");
      const s = hs(n.apiKey);
      if (!s)
        throw new O("请先填写 API Key", "config");
      const i = mi(n.region);
      if (!n.forceRefresh) {
        const g = hd(i, n.groupId);
        if (g && g.length > 0)
          return g;
      }
      const o = bo(i).voice, r = await wt(
        t,
        o,
        {
          method: "POST",
          headers: {
            Authorization: xo(s),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ voice_type: "all" }),
          signal: n.signal
        },
        n.timeoutMs
      ), l = await r.json();
      if (!r.ok || (l.base_resp?.status_code ?? 0) !== 0)
        throw new O(
          l.base_resp?.status_msg ?? r.statusText ?? "拉取音色列表失败",
          "http",
          r.status
        );
      const f = [], d = (g, y = []) => {
        y.forEach((E) => {
          const R = md(E.voice_id, E.voice_name);
          f.push({
            id: E.voice_id,
            name: E.voice_name ?? E.voice_id,
            description: E.description,
            source: g,
            language: R.language,
            gender: R.gender
          });
        });
      };
      return d("system", l.system_voice ?? []), d("voice_cloning", l.voice_cloning ?? []), d("voice_generation", l.voice_generation ?? []), gd(i, n.groupId, f), f;
    },
    async synthesize(n) {
      if (n.engine !== "minimax")
        throw new O("MiniMax 适配器收到了错误的引擎请求", "config");
      _d(n);
      const s = ud(n), i = bo(n.region).tts, o = {
        Authorization: xo(n.apiKey),
        "Content-Type": "application/json"
      };
      Ns("minimax", "synthesize", {
        model: s.model,
        voiceId: s.voice_setting.voice_id,
        region: mi(n.region),
        groupId: n.groupId.trim(),
        text: n.text
      });
      let r = null;
      for (let a = 0; a <= yo; a += 1) {
        const l = await wt(
          t,
          i,
          {
            method: "POST",
            headers: o,
            body: JSON.stringify(s),
            signal: n.signal
          },
          n.timeoutMs
        ), f = await l.json();
        if (!vd(f))
          throw new O("MiniMax 响应结构无效", "invalid_json");
        const d = f;
        if (!l.ok || (d.base_resp?.status_code ?? 0) !== 0) {
          const E = d.base_resp?.status_code ?? l.status, R = d.base_resp?.status_msg ?? l.statusText ?? "unknown error";
          if (r = `MiniMax 请求失败：code=${E}, msg=${R}`, yd(l.status, E) && a < yo) {
            ms("minimax", "retryable synthesize failure", {
              status: l.status,
              attempt: a
            }), await wu(250 * (a + 1));
            continue;
          }
          throw new O(r, "http", l.status);
        }
        const g = d.data?.audio ?? d.data?.audio_file ?? d.audio_file;
        if (!g)
          throw new O("MiniMax 响应中未找到音频字段", "missing_audio");
        const y = pd(g);
        return new Blob([Uint8Array.from(y)], { type: "audio/mpeg" });
      }
      throw new O(r ?? "MiniMax 请求失败：未知错误", "http");
    }
  };
}
function bn(e) {
  if (e === "minimax")
    return bd();
  if (e === "local_gsvi")
    return id();
  if (e === "index_tts")
    return Ou();
  if (e === "fish_audio")
    return Wu();
  throw new O(`未知 TTS 引擎：${String(e)}`, "config");
}
const hi = "tavern_multi_tts_say_rule", xd = 1, Td = {
  system: 0,
  user: 1,
  assistant: 2
};
function Ed(e) {
  const t = e.ttsEngine === "index_tts" ? e.indexTtsCharacterMappings : e.ttsEngine === "local_gsvi" ? e.gsviCharacterMappings : e.ttsEngine === "fish_audio" ? e.fishAudioCharacterMappings : e.characterMappings, n = [];
  for (const s of t) {
    const i = s.characterName.trim();
    i && !n.includes(i) && n.push(i);
  }
  return n;
}
function wd(e) {
  return e.ttsEngine === "index_tts" ? e.indexTtsInjectTemplate : e.ttsEngine === "fish_audio" ? e.fishAudioInjectTemplate : e.injectTemplate;
}
function Sd(e) {
  const t = Ed(e).join("、") || "（未配置角色映射）";
  return wd(e).replaceAll("${target_characters}", t).replaceAll("${mapped_characters}", t);
}
function Qs(e, t) {
  return !t.enabled || !t.injectEnabled ? (e.deleteExtensionPrompt(hi), { applied: !1 }) : (e.setExtensionPrompt(
    hi,
    Sd(t),
    xd,
    t.injectDepth,
    !1,
    Td[t.injectRole]
  ), { applied: !0, depth: t.injectDepth, role: t.injectRole });
}
function Ad(e) {
  e.deleteExtensionPrompt(hi);
}
function Id(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((n) => {
    const s = n.trim();
    s && t.set(s, (t.get(s) ?? 0) + 1);
  }), [...t.entries()].filter(([, n]) => n > 1).map(([n]) => n);
}
function Xn(e) {
  return [...e].sort((t, n) => t.name.localeCompare(n.name));
}
function Yn(e, t, n, s) {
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
function Zn(e, t) {
  const n = t.trim();
  if (!n)
    return { error: "请先选择存档" };
  const s = e.find((i) => i.name === n);
  return s ? { mappings: [...s.mappings] } : { error: `未找到存档：${n}` };
}
function Qn(e, t) {
  const n = t.trim();
  if (!n)
    return { error: "请先选择存档" };
  const s = e.filter((i) => i.name !== n);
  return s.length === e.length ? { error: `未找到存档：${n}` } : { presets: s, message: `已删除存档：${n}` };
}
function Cd(e, t) {
  return Object.fromEntries(Object.entries(e).filter(([, n]) => n !== t));
}
function Md(e, t) {
  const n = e.ttsEngine, s = e.cardPresetBindings[n];
  if (!Object.hasOwn(s, t)) return null;
  const i = s[t], [o, r] = Ps[n], a = e[r].find((l) => l.name === i);
  return !a || JSON.stringify(e[o]) === JSON.stringify(a.mappings) ? null : {
    settings: { ...e, [o]: a.mappings.map((l) => ({ ...l })) },
    presetName: i
  };
}
const aa = "tavern-multi-tts-presets", la = 1, ca = 2 * 1024 * 1024;
function Pd(e, t = /* @__PURE__ */ new Date()) {
  const n = Object.fromEntries(
    Jr.map((s) => {
      const [i, o] = Ps[s], r = Tt({
        [i]: e[i],
        [o]: e[o]
      });
      return [
        s,
        {
          mappings: r[i],
          presets: r[o],
          bindings: en(e.cardPresetBindings[s])
        }
      ];
    })
  );
  return { format: aa, version: la, exportedAt: t.toISOString(), engines: n };
}
function qn(e) {
  return !!(e && typeof e == "object" && !Array.isArray(e));
}
function To(e) {
  return Object.values(e).every((t) => !!t);
}
function Nd(e, t) {
  if (new TextEncoder().encode(t).byteLength > ca)
    return { error: "方案文件超过 2 MB，请拆分后重试" };
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return { error: "无法导入：文件不是有效的 JSON" };
  }
  if (!qn(n) || n.format !== aa || !qn(n.engines))
    return { error: "无法导入：不是 Multi-TTS 方案配置" };
  if (n.version !== la)
    return { error: "无法导入：不支持此方案配置版本" };
  const s = { ...e, cardPresetBindings: { ...e.cardPresetBindings } }, i = { engines: 0, mappings: 0, presets: 0, bindings: 0 };
  for (const o of Jr) {
    if (!Object.hasOwn(n.engines, o)) continue;
    const r = n.engines[o];
    if (!qn(r) || "mappings" in r && !Array.isArray(r.mappings) || "presets" in r && !Array.isArray(r.presets) || "bindings" in r && !qn(r.bindings))
      return { error: `无法导入：${o} 的映射、方案或绑定结构无效` };
    const [a, l] = Ps[o], f = Tt({
      [a]: r.mappings,
      [l]: r.presets
    }), d = f[a].filter(To), g = new Map(
      f[l].map(
        (S) => [
          S.name,
          { name: S.name, mappings: S.mappings.filter(To) }
        ]
      ).filter(([, S]) => S.mappings.length)
    ), y = new Map(
      e[l].map((S) => [S.name, S])
    );
    for (const [S, j] of g) y.set(S, j);
    const E = en(r.bindings), R = { ...e.cardPresetBindings[o], ...E };
    for (const [S, j] of Object.entries(R))
      y.has(j) || delete R[S];
    const C = Object.keys(E).filter(
      (S) => Object.hasOwn(R, S)
    ).length;
    (d.length || g.size || C) && i.engines++, i.mappings += d.length, i.presets += g.size, i.bindings += C, Object.assign(s, {
      [a]: d.length ? d : e[a],
      [l]: Array.from(y.values())
    }), s.cardPresetBindings[o] = R;
  }
  return i.engines ? { settings: s, counts: i } : { error: "无法导入：文件没有有效的映射、方案或绑定" };
}
const ua = [
  "喜",
  "怒",
  "哀",
  "惧",
  "厌恶",
  "低落",
  "惊喜",
  "平静"
], Eo = /<say\b([^>]*)>([\s\S]*?)<\/say>/gi, es = /([A-Za-z_]+)\s*=\s*(?:"([^"]*)"|“([^”]*)”)/gi, Rd = new Set(ua);
function Vd(e) {
  const t = {}, n = new RegExp(es.source, es.flags);
  let s;
  for (; (s = n.exec(e)) !== null; ) {
    const o = s[2] ?? s[3] ?? "";
    t[s[1].toLowerCase()] = o;
  }
  return e.replace(new RegExp(es.source, es.flags), "").trim() ? null : t;
}
function _n(e) {
  console.warn(`${Ce} invalid say emo`, { reason: e });
}
function kd(e) {
  if (e === void 0)
    return;
  const t = e.trim();
  if (!t) {
    _n("empty");
    return;
  }
  const s = t.replaceAll("：", ":").replaceAll("，", ",").split(",").map((o) => o.trim()).filter(Boolean);
  if (s.length < 1 || s.length > 3) {
    _n("count");
    return;
  }
  const i = {};
  for (const o of s) {
    const r = o.indexOf(":");
    if (r <= 0 || r !== o.lastIndexOf(":")) {
      _n("separator");
      return;
    }
    const a = o.slice(0, r).trim(), l = o.slice(r + 1).trim();
    if (!Rd.has(a) || a in i) {
      _n("name");
      return;
    }
    const f = Number(l);
    if (!Number.isFinite(f) || f <= 0 || f > 1) {
      _n("value");
      return;
    }
    i[a] = f;
  }
  return i;
}
function Od(e) {
  return e ? ua.filter((t) => e[t] !== void 0).map((t) => `${t}:${e[t]}`).join(",") : "";
}
function Ld(e) {
  const t = new RegExp(Eo.source, Eo.flags), n = [];
  let s, i = 0;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s[2].trim();
    if (!o)
      continue;
    const r = Vd(s[1] ?? "");
    if (!r)
      continue;
    const a = r.char?.trim(), l = kd(r.emo);
    n.push({
      index: i,
      text: o,
      ...a ? { char: a } : {},
      ...l ? { emotion: l } : {}
    }), i += 1;
  }
  return n;
}
const $d = /* @__PURE__ */ new Set([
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
]), da = /\(([a-z-]+)\)/gi, jd = /\([a-z-]+\)/gi, Gd = /\[([A-Za-z][A-Za-z\s,'".!?-]{0,39})\]/g;
function Ln(e) {
  return e.replace(/\s{2,}/g, " ").trim();
}
function Dd(e) {
  return Ln(
    e.replace(da, (t, n) => {
      const s = String(n).toLowerCase();
      return $d.has(s) ? `(${s})` : "";
    })
  );
}
function Fd(e, t = "minimax") {
  return Ln(t === "fish_audio" ? e.replace(Gd, "") : e.replace(da, ""));
}
function Ud(e) {
  return Ln(e.replace(jd, ""));
}
function Bd(e, t) {
  if (t === "fish_audio")
    return Ln(e);
  const n = Dd(e);
  return t === "local_gsvi" || t === "index_tts" ? Ud(n) : n;
}
function wo(e) {
  return e.job.engine === "index_tts" || e.job.engine === "local_gsvi";
}
function Hd(e) {
  const t = [], n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function i(d) {
    const g = t.indexOf(d);
    g >= 0 && t.splice(g, 1), d.cache_key && s.get(d.cache_key) === d && s.delete(d.cache_key);
  }
  async function o(d, g) {
    n.add(d);
    try {
      const y = await d.job.run(g, d.controller.signal, () => {
        const E = s.get(g);
        return d.job.force && E && (E.skipWrite = !0), !d.skipWrite;
      });
      d.waiters.forEach((E) => E.resolve(y));
    } catch (y) {
      d.waiters.forEach((E) => E.reject(y));
    } finally {
      n.delete(d), i(d), r();
    }
  }
  function r() {
    for (; t.length && n.size < e(); ) {
      const d = t[0];
      if (!d.cache_key || n.size && (wo(d) || [...n].some(wo))) return;
      t.shift(), o(d, d.cache_key);
    }
  }
  function a(d = () => !0) {
    for (const g of [...t, ...n]) {
      for (const y of g.waiters)
        d(y.scope) && (g.waiters.delete(y), y.resolve({ cancelled: !0 }));
      g.waiters.size || (i(g), g.controller.abort());
    }
    queueMicrotask(r);
  }
  async function l(d, g) {
    try {
      const { cache_key: y, cached: E } = await d.job.lookup(d.controller.signal);
      if (d.controller.signal.aborted) return;
      const R = !d.job.force && s.get(y);
      if (E)
        g.resolve({ blob: E });
      else if (R) {
        R.waiters.add(g);
        const C = t.indexOf(d), S = t.indexOf(R);
        S > C && (t.splice(S, 1), t.splice(C, 0, R));
      } else
        d.cache_key = y, d.job.force || s.set(y, d);
    } catch (y) {
      g.reject(y);
    } finally {
      d.cache_key || i(d), r();
    }
  }
  function f(d) {
    return d.force && a((g) => !!(g.force && g.segment_key === d.segment_key)), new Promise((g, y) => {
      const E = { scope: d, resolve: g, reject: y }, R = { job: d, controller: new AbortController(), waiters: /* @__PURE__ */ new Set([E]) };
      d.background ? t.push(R) : t.unshift(R), l(R, E);
    });
  }
  return { enqueue: f, cancel: a };
}
const $n = "data-tavern-multi-tts-rendered", Li = "data-tavern-multi-tts-swipe", Rs = "tavern-multi-tts-segment", gs = "tavern-multi-tts-fallback-list";
function gi(e, t, n) {
  return `${e}:${t}:${n}`;
}
function So(e) {
  const t = e.split(":");
  if (t.length !== 3)
    return null;
  const n = Number(t[0]), s = Number(t[1]), i = Number(t[2]);
  return [n, s, i].every(Number.isFinite) ? { message_id: n, swipe_id: s, index: i } : null;
}
function ts(e) {
  return document.querySelector(`#chat .mes[mesid="${e}"]`);
}
function Kd(e) {
  return e.querySelector(".mes_text");
}
function fa(e, t) {
  const n = e.getAttribute($n) === "true", s = e.querySelector(`.${Rs}`) !== null;
  return !n || !s ? !1 : t === void 0 ? !0 : e.getAttribute(Li) === String(t);
}
function Zt(e = document) {
  e.querySelectorAll(`.${Rs}`).forEach((t) => {
    const n = t.querySelector(".tavern-multi-tts-text")?.textContent ?? "";
    t.replaceWith(document.createTextNode(n));
  }), e.querySelectorAll(`.${gs}`).forEach((t) => t.remove()), e.querySelectorAll(`[${$n}]`).forEach((t) => {
    t.removeAttribute($n), t.removeAttribute(Li);
  });
}
function mt(e, t, n) {
  e.classList.remove("is-loading", "is-ready", "is-playing", "is-error"), t !== "idle" && e.classList.add(`is-${t}`);
  const s = e.querySelector(".tavern-multi-tts-indicator"), i = t === "error" ? n || "语音生成或播放失败，点击重试" : t === "loading" ? "正在生成语音" : t === "playing" ? "暂停播放" : "播放这句语音";
  e.title = i, e.setAttribute("aria-label", i), s && (s.title = i, s.setAttribute("aria-label", i), s.textContent = t === "loading" ? "⏳" : t === "playing" ? "⏸" : t === "error" ? "⚠" : "▶");
}
function Ao(e) {
  return e.replace(/\s+/g, "").trim();
}
function zd(e, t, n, s) {
  const i = e.splitText(t);
  i.splitText(n), i.replaceWith(s);
}
const Wd = /^(?:\[[A-Za-z][A-Za-z\s,'".!?-]{0,39}\]|\([a-z-]+\))\s*/i, Jd = /\s*(?:\[[A-Za-z][A-Za-z\s,'".!?-]{0,39}\]|\([a-z-]+\))$/i;
function Xd(e, t) {
  const n = e.trim(), s = t.trim();
  if (!n || !s || n === s)
    return { leading: [], inner: n, trailing: [] };
  let i = n;
  const o = [];
  for (; ; ) {
    const a = i.match(Wd);
    if (!a || s.startsWith(a[0].trim()))
      break;
    o.push(a[0].trim()), i = i.slice(a[0].length);
  }
  const r = [];
  for (; ; ) {
    const a = i.match(Jd);
    if (!a || s.endsWith(a[0].trim()))
      break;
    r.unshift(a[0].trim()), i = i.slice(0, i.length - a[0].length);
  }
  return { leading: o, inner: i.trim(), trailing: r };
}
function _i(e, t) {
  if (!e || e.nodeType !== Node.TEXT_NODE || t?.contains(e))
    return !1;
  const n = e.parentElement;
  return !!(n && !n.closest(`.${Rs}`) && !n.closest(`.${gs}`) && !n.closest(".mes_buttons"));
}
function Io(e, t, n, s) {
  if (n.length > 0) {
    const i = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
    );
    i.currentNode = t;
    let o = n.length - 1, r = i.previousNode();
    for (; r && o >= 0; ) {
      if (_i(r, t)) {
        let a = r.nodeValue ?? "";
        if (a.trim()) {
          for (; o >= 0; ) {
            const l = n[o], f = a.trimEnd();
            if (!f.endsWith(l))
              break;
            a = f.slice(0, f.length - l.length), o -= 1;
          }
          if (r.nodeValue = a, a.trim())
            break;
        }
      }
      r = i.previousNode();
    }
  }
  if (s.length > 0) {
    const i = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
    );
    i.currentNode = t;
    let o = 0, r = i.nextNode();
    for (; r && o < s.length; ) {
      if (_i(r, t)) {
        let a = r.nodeValue ?? "";
        if (a.trim()) {
          for (; o < s.length; ) {
            const l = s[o], f = a.trimStart();
            if (!f.startsWith(l))
              break;
            a = f.slice(l.length), o += 1;
          }
          if (r.nodeValue = a, a.trim())
            break;
        }
      }
      r = i.nextNode();
    }
  }
}
function Yd(e, t, n, s) {
  const { leading: i, inner: o, trailing: r } = Xd(t, n), a = t.trim(), l = [...new Set([a, o, n.trim()].filter(Boolean))], f = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let d = f.nextNode();
  for (; d; ) {
    if (_i(d)) {
      const g = d.nodeValue ?? "";
      for (const y of l) {
        const E = g.indexOf(y);
        if (E >= 0)
          return zd(d, E, y.length, s), y !== a && Io(e, s, i, r), !0;
        if (Ao(g) === Ao(y))
          return d.replaceWith(s), y !== a && Io(e, s, i, r), !0;
      }
    }
    d = f.nextNode();
  }
  return !1;
}
const Zd = '<path d="M12 3v11m0 0 4-4m-4 4-4-4M5 21h14" />', Qd = '<path d="M20 11a8 8 0 0 0-14.9-3.8L3 10m0 0V4m0 6h6M4 13a8 8 0 0 0 14.9 3.8L21 14m0 0v6m0-6h-6" />';
function Co(e, t) {
  const n = document.createElement("button");
  return n.type = "button", n.className = "tavern-multi-tts-action", n.setAttribute("aria-label", e), n.title = e, n.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${t}</svg>`, n;
}
function qd(e, t, n, s, i, o, r) {
  const a = gi(e, t, n.index), l = document.createElement("span");
  l.className = Rs, l.dataset.tavernMultiTtsKey = a;
  const f = document.createElement("span");
  f.className = "tavern-multi-tts-text", f.textContent = s;
  const d = document.createElement("span");
  d.className = "tavern-multi-tts-indicator";
  const g = document.createElement("span");
  g.className = "tavern-multi-tts-actions";
  const y = Co("下载这句语音", Zd), E = Co("重新生成这句语音", Qd);
  g.append(y, E), l.append(f, d, g), mt(l, "idle");
  let R = r.get(a) ?? null;
  const C = async (V = {}) => {
    mt(l, "loading");
    try {
      const X = await o.ensureAudio(n, s, i, V);
      return X.cancelled ? null : X.blob ? (mt(l, "ready"), X.blob) : (mt(l, "error", X.errorMessage), null);
    } catch {
      return mt(l, "error"), null;
    }
  }, S = () => {
    R?.stop(), R = null, r.delete(a);
  }, j = async () => {
    const V = await C();
    V && (S(), R = Dr(
      V,
      () => mt(l, "playing"),
      () => {
        R = null, r.delete(a), mt(l, "ready");
      },
      () => {
        R = null, r.delete(a), mt(l, "error");
      },
      () => mt(l, "ready")
    ), r.set(a, R));
  }, J = async () => {
    S(), await C({ force: !0 });
  }, ee = async () => {
    if (!R) {
      await j();
      return;
    }
    const V = R.getState();
    if (V === "playing") {
      R.pause();
      return;
    }
    if (V === "paused")
      try {
        await R.resume();
      } catch {
      }
  };
  return l.addEventListener("click", (V) => {
    const X = V.target;
    if (X?.closest(".tavern-multi-tts-indicator")) {
      ee();
      return;
    }
    X?.closest(".tavern-multi-tts-action") || j();
  }), y.addEventListener("click", (V) => {
    V.preventDefault(), V.stopPropagation(), (async () => {
      const X = await C();
      X && o.downloadAudio(X, e, n.index);
    })();
  }), E.addEventListener("click", (V) => {
    V.preventDefault(), V.stopPropagation(), J();
  }), l;
}
function ef(e, t, n, s, i, o = 0) {
  if (fa(e, o))
    return 0;
  e.getAttribute($n) === "true" && Zt(e);
  const r = Kd(e) ?? e, a = [];
  let l = 0;
  for (const f of n) {
    if (!f.displayText || !f.ttsText)
      continue;
    const d = qd(
      t,
      o,
      f,
      f.displayText,
      f.ttsText,
      s,
      i
    );
    Yd(r, f.text, f.displayText, d) ? l += 1 : a.push(d);
  }
  if (r.querySelectorAll(`.${gs}`).forEach((f) => f.remove()), a.length > 0) {
    const f = document.createElement("div");
    f.className = gs, a.forEach((d) => f.append(d, document.createTextNode(" "))), r.append(f), l += a.length;
  }
  return l > 0 && (e.setAttribute($n, "true"), e.setAttribute(Li, String(o))), l;
}
function Rt(e, t) {
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const s = e[n];
    if (s && t(s))
      return s;
  }
}
function pa(e, t) {
  return e.characterName.trim() === t && !!e.minimaxVoiceId.trim();
}
function ma(e, t) {
  return e.characterName.trim() === t && !!e.gsviVoiceId.trim() && !!e.gsviLanguage.trim() && !!e.gsviEmotion.trim();
}
function ha(e, t) {
  return e.characterName.trim() === t && !!e.indexTtsVoiceId.trim() && !!e.indexTtsLanguage;
}
function ga(e, t) {
  return e.characterName.trim() === t && !!e.fishAudioReferenceId.trim();
}
function _a(e, t) {
  const n = t?.trim() ?? "";
  return n ? e.ttsEngine === "index_tts" ? !!Rt(
    e.indexTtsCharacterMappings,
    (s) => ha(s, n)
  ) : e.ttsEngine === "fish_audio" ? !!Rt(
    e.fishAudioCharacterMappings,
    (s) => ga(s, n)
  ) : e.ttsEngine === "local_gsvi" ? !!Rt(
    e.gsviCharacterMappings,
    (s) => ma(s, n)
  ) : e.ttsEngine === "minimax" ? !!Rt(e.characterMappings, (s) => pa(s, n)) : !1 : !0;
}
function va(e, t) {
  const n = t?.trim() ?? "";
  if (e.ttsEngine === "index_tts") {
    const i = Rt(
      e.indexTtsCharacterMappings,
      (o) => ha(o, n)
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
      fishAudioReferenceId: Rt(
        e.fishAudioCharacterMappings,
        (o) => ga(o, n)
      )?.fishAudioReferenceId.trim() || e.fishAudioReferenceId.trim()
    };
  if (e.ttsEngine === "local_gsvi") {
    const i = Rt(
      e.gsviCharacterMappings,
      (o) => ma(o, n)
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
    minimaxVoiceId: Rt(
      e.characterMappings,
      (i) => pa(i, n)
    )?.minimaxVoiceId?.trim() || e.voiceId.trim() || e.voiceCatalogSelectedId.trim()
  };
}
function ya(e, t, n, s) {
  if (!_a(e, n))
    return null;
  const i = va(e, n);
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
function qs(e) {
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
function tf(e, t, n, s) {
  const i = va(e, n);
  return e.ttsEngine === "index_tts" ? {
    text: t,
    engine: "index_tts",
    indexTts: {
      origin: _o(e.indexTtsBaseUrl),
      model: ta,
      voiceId: i.indexTtsVoiceId ?? "",
      language: i.indexTtsLanguage ?? e.indexTtsLanguage,
      format: "wav",
      durationFactor: e.indexTtsDurationFactor,
      emoWeight: e.indexTtsEmoWeight,
      emotion: Od(s)
    }
  } : e.ttsEngine === "fish_audio" ? {
    text: t,
    engine: "fish_audio",
    fishAudio: {
      origin: sa,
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
      origin: _o(e.localGsviBaseUrl),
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
const Mo = 15;
function nf(e) {
  const t = /* @__PURE__ */ new Map(), n = Hd(() => a().maxConcurrency), s = /* @__PURE__ */ new Set(), i = [];
  let o = !1, r = !1;
  function a() {
    return e.getSettings();
  }
  function l() {
    r || !document.querySelector(".minimax-tts-segment") || (r = !0, e.warn?.("检测到旧酒馆助手 Multi-TTS 仍在装饰消息。请只启用其中一个，避免重复生成。"));
  }
  function f($, G) {
    const Y = window.setTimeout(() => {
      s.delete(Y), $();
    }, G);
    s.add(Y);
  }
  async function d($, G, Y, Z, ce, Ye, nt = {}) {
    try {
      const be = a(), xe = ya(be, Z, ce, Ye);
      if (!xe)
        return { blob: null, errorMessage: "无法合成：请检查引擎必填配置和角色音色映射" };
      const we = tf(be, Z, ce, Ye);
      return await n.enqueue({
        message_id: G,
        swipe_id: Y,
        segment_key: $,
        engine: xe.engine,
        ...nt,
        async lookup(Le) {
          const te = await Uc(we), $e = nt.force || Le.aborted ? null : await Jc(te);
          return { cache_key: te, cached: $e };
        },
        async run(Le, te, $e) {
          const Ve = await bn(xe.engine).synthesize({ ...xe, signal: te });
          if (te.aborted) return { cancelled: !0 };
          if (!$e()) return { blob: Ve };
          try {
            await Xc(Le, Ve);
          } catch {
            console.warn(`${Ce} 写入语音缓存失败，本次音频仍可使用`);
          }
          return { blob: Ve };
        }
      });
    } catch (be) {
      return ea(be) ? be.code === "cancelled" ? { cancelled: !0 } : { blob: null, errorMessage: be.message } : { blob: null, errorMessage: "语音合成失败，请检查服务连接后重试" };
    }
  }
  function g($, G) {
    if (typeof $.swipe_id == "number" && Number.isFinite($.swipe_id))
      return $.swipe_id;
    const Y = Number(G?.getAttribute("swipeid"));
    return Number.isFinite(Y) ? Y : 0;
  }
  function y($, G) {
    for (const [Y, Z] of t) {
      const ce = So(Y);
      ce && ce.message_id === $ && ce.swipe_id !== G && (Z.stop(), t.delete(Y));
    }
  }
  function E($) {
    for (const [G, Y] of t) {
      const Z = So(G);
      Z && Z.message_id === $ && (Y.stop(), t.delete(G));
    }
  }
  function R($, G, Y) {
    if (typeof $.swipe_id != "number" || !Number.isFinite($.swipe_id))
      return !0;
    const Z = G.getAttribute("swipeid");
    if (Z === null || Z === "")
      return !0;
    const ce = Number(Z);
    return Number.isFinite(ce) && ce === Y && ce === $.swipe_id;
  }
  function C($, G) {
    n.cancel((Z) => Z.message_id === $ && Z.swipe_id !== G), y($, G);
    const Y = e.findMessageElement($) ?? ts($);
    Y && Zt(Y);
  }
  function S($, G = {}) {
    const Y = G.attempt ?? 0, Z = a();
    if (!Z.enabled)
      return;
    const ce = e.getChatMessage($);
    if (!ce || ce.is_user || ce.is_system)
      return;
    const Ye = typeof ce.mes == "string" ? ce.mes : "", nt = Ld(Ye).filter(
      (te) => _a(Z, te.char)
    ), be = e.findMessageElement($) ?? ts($);
    if (nt.length === 0) {
      be && Zt(be);
      return;
    }
    if (!be) {
      Y < Mo && f(() => S($, { ...G, attempt: Y + 1 }), 120);
      return;
    }
    const xe = g(ce, be);
    if (!R(ce, be, xe)) {
      Y < Mo && f(() => S($, { ...G, attempt: Y + 1 }), 120);
      return;
    }
    if (fa(be, xe))
      return;
    be.getAttribute("data-tavern-multi-tts-rendered") === "true" && Zt(be), y($, xe), l();
    const we = nt.map((te) => ({
      ...te,
      displayText: Fd(te.text, Z.ttsEngine),
      ttsText: Bd(te.text, Z.ttsEngine)
    })), Le = (te) => G.skipPrefetch ? !1 : Z.prefetchMode === "auto_all" ? !0 : Z.prefetchMode === "auto_first_n" ? te < Z.prefetchFirstCount : !1;
    ef(
      be,
      $,
      we,
      {
        ensureAudio: async (te, $e, Fe, Ve) => {
          const Ct = gi($, xe, te.index);
          return await d(
            Ct,
            $,
            xe,
            Fe,
            te.char,
            te.emotion,
            Ve
          );
        },
        downloadAudio(te, $e, Fe) {
          const Ve = te.type.toLowerCase().includes("wav") ? "wav" : "mp3";
          Ur(te, Zc($e, Fe, Ve));
        }
      },
      t,
      xe
    ), we.forEach((te, $e) => {
      Le($e) && te.ttsText && d(
        gi($, xe, te.index),
        $,
        xe,
        te.ttsText,
        te.char,
        te.emotion,
        { background: !0 }
      );
    });
  }
  function j(...$) {
    const G = Number($[0]);
    Number.isFinite(G) && f(() => S(G), 0);
  }
  function J(...$) {
    const G = Number($[0]);
    if (!Number.isFinite(G))
      return;
    n.cancel((Z) => Z.message_id === G);
    const Y = e.findMessageElement(G) ?? ts(G);
    Y && Zt(Y), E(G), f(() => S(G), 0);
  }
  function ee(...$) {
    const G = Number($[0]);
    if (!Number.isFinite(G))
      return;
    const Y = e.findMessageElement(G) ?? ts(G), Z = e.getChatMessage(G), ce = Z ? g(Z, Y) : 0;
    C(G, ce), f(() => S(G, { skipPrefetch: !0 }), 0);
  }
  function V($ = {}) {
    document.querySelectorAll("#chat .mes[mesid]").forEach((G) => {
      const Y = Number(G.getAttribute("mesid"));
      Number.isFinite(Y) && S(Y, $);
    });
  }
  function X($, G) {
    e.eventSource.on($, G), i.push(() => e.eventSource.removeListener($, G));
  }
  function Ae() {
    const $ = a(), G = e.getCurrentChatTarget?.() ?? null, Y = G ? Md($, G.key) : null;
    return e.syncChatTarget?.(G, Y?.settings), Y?.settings ?? $;
  }
  function Me() {
    o || (o = !0, Qs(e, Ae()), X(e.eventNames.messageReceived, j), X(e.eventNames.messageRendered, j), X(e.eventNames.messageUpdated, J), X(e.eventNames.messageSwiped, ee), X(e.eventNames.moreMessagesLoaded, () => {
      V({ skipPrefetch: !0 });
    }), X(e.eventNames.chatChanged, () => {
      de(), Qs(e, Ae()), V({ skipPrefetch: !0 });
    }), V({ skipPrefetch: !0 }), console.info(`${Ce} chat runtime started`));
  }
  function fe() {
    i.splice(0).forEach(($) => $()), de(), Ad(e), o = !1, console.info(`${Ce} chat runtime stopped`);
  }
  function de() {
    s.forEach(($) => window.clearTimeout($)), s.clear(), n.cancel(), t.forEach(($) => $.stop()), t.clear(), Gr(), Zt(document);
  }
  function Ee() {
    Qs(e, a());
  }
  function le() {
    de(), a().enabled && V({ skipPrefetch: !0 });
  }
  function Jt() {
    Ee(), le();
  }
  return { start: Me, stop: fe, syncFromSettings: Jt, syncInjection: Ee, refreshDecorations: le, decorate: S };
}
function ct(e) {
  return typeof e == "object" && e !== null;
}
function sf(e) {
  if (ct(e) && !(typeof e.on != "function" || typeof e.removeListener != "function"))
    return e;
}
function of(e) {
  return !ct(e) || typeof e.getContext != "function" ? null : e;
}
function rf(e) {
  if (!ct(e))
    throw new Error("SillyTavern.getContext() 未返回对象");
  if (!ct(e.extensionSettings))
    throw new Error("SillyTavern 上下文缺少 extensionSettings");
  if (typeof e.saveSettingsDebounced != "function")
    throw new Error("SillyTavern 上下文缺少 saveSettingsDebounced");
  const t = sf(e.eventSource), n = ct(e.eventTypes) ? e.eventTypes : ct(e.event_types) ? e.event_types : void 0, s = n ? {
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
    characterId: e.characterId,
    groupId: e.groupId,
    characters: e.characters,
    groups: e.groups,
    setExtensionPrompt: typeof e.setExtensionPrompt == "function" ? e.setExtensionPrompt : void 0,
    extensionPrompts: ct(e.extensionPrompts) ? e.extensionPrompts : void 0
  };
}
function _s() {
  const e = of(globalThis.SillyTavern);
  if (!e)
    throw new Error("SillyTavern.getContext() 不可用。请在 SillyTavern 中加载此扩展");
  return rf(e.getContext());
}
function xn(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Po(e) {
  return typeof e == "number" && Number.isFinite(e) ? String(e) : xn(e);
}
function af() {
  const e = _s(), t = Po(e.groupId);
  if (t) {
    const a = Array.isArray(e.groups) ? e.groups.find((l) => ct(l) && Po(l.id) === t) : void 0;
    return { key: `group:${t}`, name: xn(a?.name) || t, kind: "group" };
  }
  const n = e.characterId;
  if (typeof n != "number" && !xn(n)) return null;
  const s = Number(n);
  if (!Number.isInteger(s) || s < 0 || !Array.isArray(e.characters)) return null;
  const i = e.characters[s];
  if (!ct(i)) return null;
  const o = xn(i.avatar), r = xn(i.name) || o;
  return r ? { key: o ? `char:${o}` : `char_name:${r}`, name: r, kind: "character" } : null;
}
function ba() {
  const e = _s();
  return {
    readRawSettings() {
      return e.extensionSettings[zs];
    },
    writeSettings(t) {
      e.extensionSettings[zs] = t, e.saveSettingsDebounced();
    },
    removeSettings() {
      delete e.extensionSettings[zs], e.saveSettingsDebounced();
    },
    findSettingsRoot: bu,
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
function lf(e) {
  return ct(e) ? {
    mes: typeof e.mes == "string" ? e.mes : void 0,
    is_user: typeof e.is_user == "boolean" ? e.is_user : void 0,
    is_system: typeof e.is_system == "boolean" ? e.is_system : void 0,
    swipe_id: typeof e.swipe_id == "number" ? e.swipe_id : void 0
  } : null;
}
function cf(e) {
  const t = _s();
  if (!t.eventSource)
    throw new Error("SillyTavern eventSource 不可用，无法监听消息事件");
  const n = t.eventSource;
  return {
    getSettings: e,
    getCurrentChatTarget: af,
    getChatMessage(s) {
      const { chat: i } = _s();
      return Array.isArray(i) ? lf(i[s]) : null;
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
        i.warning(s, Ce);
        return;
      }
      console.warn(`${Ce} ${s}`);
    }
  };
}
const uf = {
  ja: "おはようございます。これは Tavern Multi-TTS のテスト音声です。",
  zh: "你好，这是 Tavern Multi-TTS 的测试语音。",
  en: "Hello, this is a Tavern Multi-TTS test voice."
}, df = {
  ja: "こんにちは、これは GSVI の音声参照用サンプルです。",
  zh: "你好，这是一段 GSVI 的语音参考音频。",
  en: "Hello, this is a GSVI reference voice sample."
}, ff = {
  ja: "こんにちは、これは IndexTTS のテスト音声です。",
  zh: "你好，这是 IndexTTS 的测试语音。",
  en: "Hello, this is an IndexTTS test voice."
}, pf = {
  ja: "こんにちは、これは Fish Audio のテスト音声です。",
  zh: "你好，这是 Fish Audio 的测试语音。",
  en: "Hello, this is a Fish Audio test voice."
}, mf = [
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
], hf = [
  "不切",
  "凑四句一切",
  "凑50字一切",
  "按中文句号。切",
  "按英文句号.切",
  "按标点符号切"
];
function gf(e, t) {
  return e === "local_gsvi" ? df[t] : e === "index_tts" ? ff[t] : e === "fish_audio" ? pf[t] : uf[t];
}
function _f() {
  return {
    search: "",
    language: "all",
    gender: "all",
    source: "all"
  };
}
function ns() {
  return {
    voices: [],
    filter: _f()
  };
}
function No() {
  return {
    minimax: ns(),
    local_gsvi: ns(),
    index_tts: ns(),
    fish_audio: ns()
  };
}
function vf(e, t) {
  return t === "minimax" ? e.minimax : t === "local_gsvi" ? e.local_gsvi : t === "index_tts" ? e.index_tts : e.fish_audio;
}
function Ro(e, t, n) {
  const s = vf(e, t);
  return s.voices = [...n], e;
}
function yf(e) {
  return [
    ...new Set(e.map((t) => t.language).filter((t) => !!t))
  ].sort();
}
function bf(e, t) {
  const n = t.search.trim().toLowerCase();
  return e.filter((s) => t.language !== "all" && s.language !== t.language || t.gender !== "all" && s.gender !== t.gender || t.source !== "all" && s.source !== t.source ? !1 : n ? [s.id, s.name, ...s.description ?? []].join(" ").toLowerCase().includes(n) : !0);
}
function Vo(e) {
  const t = [e.language, e.gender, e.source].filter(Boolean);
  return t.length > 0 ? `${e.name} (${t.join(" / ")})` : e.name;
}
function ko(e) {
  return e?.languages ?? [];
}
function Oo(e, t) {
  const n = t.trim();
  return !e || !n ? [] : e.emotionsByLanguage?.[n] ?? [];
}
function Lo(e) {
  return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(2)} MB`;
}
const xf = ["data-color-scheme"], Tf = { class: "inline-drawer" }, Ef = { class: "inline-drawer-toggle inline-drawer-header" }, wf = { class: "inline-drawer-content" }, Sf = { class: "mtts-card" }, Af = { class: "mtts-card-head" }, If = { class: "mtts-title" }, Cf = { class: "mtts-version" }, Mf = ["title"], Pf = { class: "mtts-enable" }, Nf = {
  class: "mtts-tabs",
  role: "tablist",
  "aria-label": "TTS 引擎"
}, Rf = ["aria-selected"], Vf = ["aria-selected"], kf = ["aria-selected"], Of = ["aria-selected"], Lf = {
  class: "mtts-section",
  "aria-labelledby": "mtts-service-title"
}, $f = { class: "mtts-field" }, jf = { class: "mtts-secret-row" }, Gf = ["type"], Df = ["aria-label"], Ff = { class: "mtts-grid" }, Uf = { class: "mtts-field" }, Bf = { class: "mtts-field" }, Hf = { class: "mtts-field" }, Kf = { class: "mtts-actions" }, zf = ["disabled"], Wf = ["disabled"], Jf = {
  key: 0,
  class: "mtts-fold"
}, Xf = { class: "mtts-fold-body" }, Yf = { class: "mtts-grid" }, Zf = { class: "mtts-field" }, Qf = { class: "mtts-field" }, qf = ["value"], ep = { class: "mtts-field" }, tp = { class: "mtts-field" }, np = { class: "mtts-field" }, sp = ["value"], ip = { value: "" }, op = ["value"], rp = { class: "mtts-control-row" }, ap = { class: "mtts-field" }, lp = ["disabled"], cp = { class: "mtts-grid" }, up = { class: "mtts-field" }, dp = { value: "" }, fp = ["value"], pp = ["value"], mp = { class: "mtts-field" }, hp = ["value"], gp = { class: "mtts-field" }, _p = { class: "mtts-secret-row" }, vp = ["type"], yp = ["aria-label"], bp = { class: "mtts-field" }, xp = ["value"], Tp = { class: "mtts-field" }, Ep = { id: "fish-audio-voice-suggestions" }, wp = ["value"], Sp = { class: "mtts-actions" }, Ap = ["disabled"], Ip = ["disabled"], Cp = { class: "mtts-control-row" }, Mp = { class: "mtts-field" }, Pp = ["disabled"], Np = { class: "mtts-grid" }, Rp = { class: "mtts-field" }, Vp = { value: "" }, kp = ["value"], Op = { class: "mtts-field" }, Lp = ["value"], $p = { class: "mtts-field" }, jp = ["value"], Gp = { class: "mtts-actions" }, Dp = { class: "mtts-field" }, Fp = ["disabled"], Up = {
  class: "mtts-section",
  "aria-labelledby": "mtts-mapping-title"
}, Bp = { class: "mtts-section-head" }, Hp = {
  id: "mtts-mapping-title",
  class: "mtts-section-title"
}, Kp = { class: "mtts-count" }, zp = {
  key: 0,
  class: "mtts-empty"
}, Wp = { class: "mtts-field" }, Jp = ["onUpdate:modelValue"], Xp = { class: "mtts-field" }, Yp = ["onUpdate:modelValue"], Zp = {
  key: 0,
  class: "mtts-field"
}, Qp = ["value", "onChange"], qp = ["value"], em = { class: "mtts-mapping-actions" }, tm = ["disabled", "onClick"], nm = ["onClick"], sm = { class: "mtts-field" }, im = ["onUpdate:modelValue"], om = { class: "mtts-grid" }, rm = { class: "mtts-field" }, am = ["onUpdate:modelValue"], lm = { value: "" }, cm = ["value"], um = ["value"], dm = { class: "mtts-field" }, fm = ["onUpdate:modelValue"], pm = ["value"], mm = { class: "mtts-mapping-actions" }, hm = ["disabled", "onClick"], gm = ["onClick"], _m = { class: "mtts-field" }, vm = ["onUpdate:modelValue"], ym = { class: "mtts-field" }, bm = ["onUpdate:modelValue"], xm = { class: "mtts-mapping-actions" }, Tm = ["disabled", "onClick"], Em = ["onClick"], wm = { class: "mtts-field" }, Sm = ["onUpdate:modelValue"], Am = { class: "mtts-grid" }, Im = { class: "mtts-field" }, Cm = ["onUpdate:modelValue"], Mm = { value: "" }, Pm = ["value"], Nm = { class: "mtts-field" }, Rm = ["onUpdate:modelValue"], Vm = ["value"], km = { class: "mtts-field" }, Om = ["onUpdate:modelValue"], Lm = ["value"], $m = { class: "mtts-mapping-actions" }, jm = ["disabled", "onClick"], Gm = ["onClick"], Dm = {
  key: 4,
  class: "mtts-hint"
}, Fm = { class: "mtts-fold" }, Um = { class: "mtts-fold-body" }, Bm = { class: "mtts-field" }, Hm = { class: "mtts-field" }, Km = ["value"], zm = { class: "mtts-actions" }, Wm = ["disabled"], Jm = ["disabled"], Xm = { class: "mtts-hint mtts-binding-status" }, Ym = { class: "mtts-actions" }, Zm = ["disabled"], Qm = ["disabled"], qm = { class: "mtts-actions" }, eh = ["disabled"], th = { class: "mtts-fold" }, nh = { class: "mtts-fold-body" }, sh = { class: "mtts-enable" }, ih = { class: "mtts-field" }, oh = { class: "mtts-label" }, rh = { class: "mtts-field" }, ah = { class: "mtts-field" }, lh = { class: "mtts-fold" }, ch = { class: "mtts-fold-body" }, uh = { class: "mtts-field" }, dh = {
  key: 0,
  class: "mtts-grid"
}, fh = {
  key: 0,
  class: "mtts-field"
}, ph = { class: "mtts-field" }, mh = {
  key: 1,
  class: "mtts-hint"
}, hh = { class: "mtts-hint" }, gh = { class: "mtts-actions" }, _h = ["disabled"], vh = ["disabled"], yh = { class: "mtts-fold" }, bh = { class: "mtts-fold-body" }, xh = { class: "mtts-field" }, Th = ["value"], Eh = { class: "mtts-field" }, wh = { class: "mtts-label" }, Sh = { class: "mtts-field" }, Ah = { class: "mtts-label" }, Ih = { class: "mtts-field" }, Ch = { class: "mtts-label" }, Mh = { class: "mtts-field" }, Ph = { class: "mtts-secret-row" }, Nh = ["type"], Rh = ["aria-label"], Vh = { class: "mtts-grid" }, kh = { class: "mtts-field" }, Oh = ["value"], Lh = { class: "mtts-field" }, $h = ["value"], jh = { class: "mtts-field" }, Gh = { class: "mtts-label" }, Dh = { class: "mtts-field" }, Fh = { class: "mtts-label" }, Uh = { class: "mtts-field" }, Bh = { class: "mtts-label" }, Hh = { class: "mtts-field" }, Kh = { class: "mtts-label" }, zh = { class: "mtts-field" }, Wh = { class: "mtts-label" }, Jh = /* @__PURE__ */ Tl({
  __name: "settings-panel",
  props: {
    displayName: {},
    version: {},
    settings: {},
    onSettingsChange: { type: Function }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ qt(Tt(n.settings)), i = /* @__PURE__ */ qt({ apiKey: !1, fishAudioApiKey: !1, localGsviAuthToken: !1 }), o = { "s3-pro-free": "S3 Pro Free", "s3-pro": "S3 Pro", "drama-3": "Drama 3" }, r = /* @__PURE__ */ Ke(""), a = /* @__PURE__ */ Ke(!1), l = /* @__PURE__ */ Ke(!1), f = /* @__PURE__ */ qt(No()), d = /* @__PURE__ */ Ke(""), g = /* @__PURE__ */ Ke(""), y = /* @__PURE__ */ Ke(null), E = /* @__PURE__ */ Ke(null), R = /* @__PURE__ */ Ke(!1), C = /* @__PURE__ */ Ke(0), S = /* @__PURE__ */ Ke(0), j = /* @__PURE__ */ Ke("saved"), J = /* @__PURE__ */ Ke("light"), ee = /* @__PURE__ */ qt({
      minimax: { kind: "unchecked", detail: "" },
      local_gsvi: { kind: "unchecked", detail: "" },
      index_tts: { kind: "unchecked", detail: "" },
      fish_audio: { kind: "unchecked", detail: "" }
    });
    let V, X = !0, Ae, Me = null;
    const fe = pe(() => s.ttsEngine === "minimax"), de = pe(() => s.ttsEngine === "local_gsvi"), Ee = pe(() => s.ttsEngine === "index_tts"), le = pe(() => s.ttsEngine === "fish_audio"), Jt = pe(() => f.minimax.voices), $ = pe(() => f.local_gsvi.voices), G = pe(() => f.index_tts.voices), Y = pe(() => f.fish_audio.voices), Z = pe(
      () => bf(f.minimax.voices, f.minimax.filter)
    ), ce = pe(() => yf(f.minimax.voices)), Ye = pe(
      () => f.local_gsvi.voices.find((_) => _.id === s.localGsviModel)
    ), nt = pe(() => ko(Ye.value)), be = pe(
      () => Oo(Ye.value, s.localGsviLanguage)
    ), xe = pe(() => Ee.value ? s.indexTtsCharacterMappings.length : le.value ? s.fishAudioCharacterMappings.length : de.value ? s.gsviCharacterMappings.length : s.characterMappings.length), we = pe(() => Ee.value ? Xn(s.indexTtsCharacterMappingPresets) : le.value ? Xn(s.fishAudioCharacterMappingPresets) : de.value ? Xn(s.gsviCharacterMappingPresets) : Xn(s.characterMappingPresets)), Le = pe(() => {
      const _ = y.value?.key;
      return _ ? s.cardPresetBindings[s.ttsEngine][_] ?? "" : "";
    }), te = pe(
      () => !!(y.value && we.value.some((_) => _.name === g.value))
    ), $e = pe(
      () => Id(
        (Ee.value ? s.indexTtsCharacterMappings : de.value ? s.gsviCharacterMappings : le.value ? s.fishAudioCharacterMappings : s.characterMappings).map((_) => _.characterName)
      )
    ), Fe = pe(() => fe.value ? "试听默认音色（消耗额度）" : de.value ? "试听默认模型" : le.value ? "试听默认音色（消耗额度）" : "试听默认音色"), Ve = pe(() => Lo(S.value)), Ct = pe(() => Ee.value ? "IndexTTS" : de.value ? "GSVI" : le.value ? "Fish Audio" : "MiniMax"), jt = pe(() => ee[s.ttsEngine]), ft = pe(() => {
      const _ = jt.value;
      return _.kind === "connecting" ? "正在连接" : _.kind === "online" ? _.detail ? `${Ct.value} 在线 · ${_.detail}` : `${Ct.value} 在线` : _.kind === "offline" ? _.detail ? `服务离线 · ${_.detail}` : "服务离线" : "尚未检查";
    }), $i = pe(() => j.value === "saving" ? "正在保存…" : j.value === "error" ? "保存失败，请重试" : "✓ 所有修改已自动保存");
    vl(
      s,
      () => {
        try {
          const _ = Tt(s), c = Ae !== void 0 && JSON.stringify(_) === Ae;
          if (Ae = void 0, c) return;
          if (n.onSettingsChange(_), X) {
            X = !1, j.value = "saved";
            return;
          }
          j.value = "saving", window.clearTimeout(V), V = window.setTimeout(() => {
            j.value = "saved";
          }, 180);
        } catch {
          j.value = "error";
        }
      },
      { deep: !0 }
    );
    function m(_, c) {
      if (y.value = _, c) {
        const p = Tt(c);
        Ae = JSON.stringify(p), Object.assign(s, p);
      }
    }
    t({ syncChatTarget: m });
    function h(_, c = !1) {
      r.value = _, a.value = c;
    }
    function v(_, c = "") {
      ee[s.ttsEngine] = { kind: _, detail: c };
    }
    function w(_) {
      i.apiKey = i.fishAudioApiKey = i.localGsviAuthToken = !1, s.ttsEngine = _;
    }
    function b(_) {
      return _.replaceAll("存档", "方案");
    }
    function x() {
      J.value = M();
    }
    function M() {
      const _ = (document.documentElement.getAttribute("data-theme") || document.body.getAttribute("data-theme") || "").toLowerCase();
      if (_.includes("dark"))
        return "dark";
      if (_.includes("light"))
        return "light";
      if (document.documentElement.classList.contains("dark") || document.body.classList.contains("dark"))
        return "dark";
      const p = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g);
      return p && p.length >= 3 ? (0.2126 * Number(p[0]) + 0.7152 * Number(p[1]) + 0.0722 * Number(p[2])) / 255 < 0.45 ? "dark" : "light" : typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function I(_, c) {
      if (ea(_)) {
        h(_.message, !0);
        return;
      }
      h(_ instanceof Error ? _.message : c, !0);
    }
    function A() {
      return s.characterMappings.map((_) => ({
        characterName: _.characterName.trim(),
        minimaxVoiceId: _.minimaxVoiceId.trim()
      })).filter((_) => _.characterName && _.minimaxVoiceId);
    }
    function T() {
      return s.gsviCharacterMappings.map((_) => ({
        characterName: _.characterName.trim(),
        gsviVoiceId: _.gsviVoiceId.trim(),
        gsviLanguage: _.gsviLanguage.trim(),
        gsviEmotion: _.gsviEmotion.trim()
      })).filter(
        (_) => _.characterName && _.gsviVoiceId && _.gsviLanguage && _.gsviEmotion
      );
    }
    function U() {
      return s.indexTtsCharacterMappings.map((_) => ({
        characterName: _.characterName.trim(),
        indexTtsVoiceId: _.indexTtsVoiceId.trim(),
        indexTtsLanguage: _.indexTtsLanguage
      })).filter((_) => _.characterName && _.indexTtsVoiceId && _.indexTtsLanguage);
    }
    function P() {
      return s.fishAudioCharacterMappings.map((_) => ({
        characterName: _.characterName.trim(),
        fishAudioReferenceId: _.fishAudioReferenceId.trim()
      })).filter((_) => _.characterName && _.fishAudioReferenceId);
    }
    function D() {
      return s.ttsEngine === "minimax" ? "请先填写 API Key" : s.ttsEngine === "local_gsvi" ? "请先填写 Local-GSVI 服务地址" : s.ttsEngine === "fish_audio" ? "请先填写 Fish Audio API Key" : "请先填写 IndexTTS 服务地址";
    }
    function H(_) {
      return s.ttsEngine === "local_gsvi" ? `已加载 ${_} 个模型` : s.ttsEngine === "fish_audio" ? `已加载 ${_} 个音色模型` : `已加载 ${_} 个音色`;
    }
    async function z(_, c, p) {
      if (!l.value) {
        l.value = !0, c && h(c);
        try {
          await _();
        } catch (Q) {
          I(Q, p);
        } finally {
          l.value = !1;
        }
      }
    }
    async function ne(_ = !1) {
      await z(
        async () => {
          v("connecting");
          const c = qs(s);
          if (!c) {
            const Q = D();
            v("offline", Q), h(Q, !0);
            return;
          }
          c.engine === "minimax" && (c.forceRefresh = _);
          const p = s.ttsEngine;
          try {
            const Q = await bn(p).listVoices(c);
            Ro(f, p, Q);
            const L = H(Q.length);
            v("online", L), h(L);
          } catch (Q) {
            throw v("offline"), Q;
          }
        },
        "",
        "拉取列表失败"
      );
    }
    function se(_) {
      s.voiceId = _, s.voiceCatalogSelectedId = _;
    }
    function ge() {
      if (fe.value) {
        s.characterMappings.push({ characterName: "", minimaxVoiceId: "" });
        return;
      }
      if (de.value) {
        s.gsviCharacterMappings.push({
          characterName: "",
          gsviVoiceId: "",
          gsviLanguage: "",
          gsviEmotion: ""
        });
        return;
      }
      if (le.value) {
        s.fishAudioCharacterMappings.push({
          characterName: "",
          fishAudioReferenceId: ""
        });
        return;
      }
      s.indexTtsCharacterMappings.push({
        characterName: "",
        indexTtsVoiceId: "",
        indexTtsLanguage: s.indexTtsLanguage
      });
    }
    function ye(_) {
      if (fe.value) {
        s.characterMappings.splice(_, 1);
        return;
      }
      if (de.value) {
        s.gsviCharacterMappings.splice(_, 1);
        return;
      }
      if (le.value) {
        s.fishAudioCharacterMappings.splice(_, 1);
        return;
      }
      s.indexTtsCharacterMappings.splice(_, 1);
    }
    function Ue() {
      const _ = d.value, c = we.value.some((Q) => Q.name === _.trim());
      if (c && !window.confirm(`方案「${_.trim()}」已存在，要覆盖吗？`))
        return;
      const p = fe.value ? Yn(s.characterMappingPresets, _, A(), c) : de.value ? Yn(s.gsviCharacterMappingPresets, _, T(), c) : le.value ? Yn(
        s.fishAudioCharacterMappingPresets,
        _,
        P(),
        c
      ) : Yn(
        s.indexTtsCharacterMappingPresets,
        _,
        U(),
        c
      );
      if ("error" in p) {
        h(b(p.error), !0);
        return;
      }
      fe.value ? s.characterMappingPresets = p.presets : de.value ? s.gsviCharacterMappingPresets = p.presets : le.value ? s.fishAudioCharacterMappingPresets = p.presets : s.indexTtsCharacterMappingPresets = p.presets, g.value = _.trim(), h(b(p.message));
    }
    function Be() {
      const _ = fe.value ? Zn(s.characterMappingPresets, g.value) : de.value ? Zn(s.gsviCharacterMappingPresets, g.value) : le.value ? Zn(s.fishAudioCharacterMappingPresets, g.value) : Zn(s.indexTtsCharacterMappingPresets, g.value);
      if ("error" in _) {
        h(b(_.error), !0);
        return;
      }
      (fe.value ? A().length > 0 : de.value ? T().length > 0 : le.value ? P().length > 0 : U().length > 0) && !window.confirm("载入方案会覆盖当前映射，确定继续吗？") || (fe.value ? s.characterMappings = _.mappings : de.value ? s.gsviCharacterMappings = _.mappings : le.value ? s.fishAudioCharacterMappings = _.mappings : s.indexTtsCharacterMappings = _.mappings, h(`已载入方案：${g.value}`));
    }
    function Gt() {
      if (!window.confirm(`确定删除方案「${g.value}」吗？`))
        return;
      const _ = fe.value ? Qn(s.characterMappingPresets, g.value) : de.value ? Qn(s.gsviCharacterMappingPresets, g.value) : le.value ? Qn(s.fishAudioCharacterMappingPresets, g.value) : Qn(s.indexTtsCharacterMappingPresets, g.value);
      if ("error" in _) {
        h(b(_.error), !0);
        return;
      }
      fe.value ? s.characterMappingPresets = _.presets : de.value ? s.gsviCharacterMappingPresets = _.presets : le.value ? s.fishAudioCharacterMappingPresets = _.presets : s.indexTtsCharacterMappingPresets = _.presets, s.cardPresetBindings[s.ttsEngine] = Cd(
        s.cardPresetBindings[s.ttsEngine],
        g.value.trim()
      ), g.value = "", h(b(_.message));
    }
    function Dn() {
      const _ = y.value;
      if (!_ || !te.value) return;
      const c = g.value;
      s.cardPresetBindings[s.ttsEngine][_.key] = c, h(`已绑定「${c}」，下次打开此对话时会自动载入`);
    }
    function Pe() {
      const _ = y.value;
      !_ || !Le.value || (delete s.cardPresetBindings[s.ttsEngine][_.key], h("已解除当前对话的方案绑定，现有映射保留"));
    }
    function He() {
      try {
        const _ = JSON.stringify(Pd(s), null, 2);
        Ur(new Blob([_], { type: "application/json" }), "tavern_multi_tts_presets.json"), h("已导出四个引擎的映射、方案和绑定");
      } catch {
        h("无法导出方案配置，请检查浏览器下载权限", !0);
      }
    }
    function pn() {
      E.value && (E.value.value = "");
    }
    async function Fn(_) {
      const p = _.currentTarget.files?.[0];
      if (pn(), !(!p || R.value)) {
        if (p.size > ca) {
          h("方案文件超过 2 MB，请拆分后重试", !0);
          return;
        }
        R.value = !0;
        try {
          const Q = await p.text();
          if (!E.value) return;
          const L = Nd(s, Q);
          if ("error" in L) {
            h(L.error, !0);
            return;
          }
          const { counts: Bn } = L, Gi = `${Bn.engines} 个引擎，${Bn.mappings} 条映射、${Bn.presets} 个方案、${Bn.bindings} 条绑定`;
          if (!window.confirm(
            `导入 ${Gi}？非空映射会替换对应引擎的当前映射，同名方案与同目标绑定会覆盖。不会修改 API Key 或服务配置。`
          )) {
            h("已取消导入，未更改设置");
            return;
          }
          Object.assign(s, L.settings), h(`已导入 ${Gi}`);
        } catch {
          h("读取方案文件失败，请重新选择 JSON 文件", !0);
        } finally {
          R.value = !1;
        }
      }
    }
    async function Un() {
      if (s.ttsEngine === "fish_audio") {
        await z(
          async () => {
            v("connecting");
            const _ = qs(s);
            if (!_ || _.engine !== "fish_audio") {
              const p = "请先填写 Fish Audio API Key";
              v("offline", p), h(p, !0);
              return;
            }
            const c = await bn("fish_audio").checkHealth(_);
            v(c.ok ? "online" : "offline", c.message), h(c.message, !c.ok);
          },
          "",
          "检查 Fish Audio 连接失败"
        );
        return;
      }
      if (s.ttsEngine !== "index_tts") {
        await ne(!0);
        return;
      }
      await z(
        async () => {
          v("connecting");
          const _ = qs(s);
          if (!_ || _.engine !== "index_tts") {
            const p = "请先填写 IndexTTS 服务地址";
            v("offline", p), h(p, !0);
            return;
          }
          const c = bn("index_tts");
          try {
            const p = await c.checkHealth(_);
            if (!p.ok) {
              v("offline", p.message), h(p.message, !0);
              return;
            }
            try {
              const Q = await c.listVoices(_);
              Ro(f, "index_tts", Q);
              const L = H(Q.length);
              v("online", L), h(p.message);
            } catch (Q) {
              v("online", p.message), I(Q, "拉取音色失败");
            }
          } catch (p) {
            throw v("offline"), p;
          }
        },
        "",
        "检查 IndexTTS 连接失败"
      );
    }
    async function mn(_) {
      await z(
        async () => {
          const c = gf(s.ttsEngine, s.testLanguage), p = ya(s, c, _);
          if (!p) {
            h(
              _ ? `角色「${_}」未完整映射，无法测试` : "请先补全当前引擎的默认音色/模型后再测试",
              !0
            );
            return;
          }
          const Q = await bn(s.ttsEngine).synthesize(p);
          Dr(Q), h(_ ? `正在试听「${_}」` : "正在试听默认音色");
        },
        "正在合成测试语音…",
        "测试语音失败"
      );
    }
    async function ji() {
      await z(
        async () => {
          const _ = await Yc();
          C.value = _.count, S.value = _.totalBytes, h(`缓存 ${_.count} 条，${Lo(_.totalBytes)}`);
        },
        "正在读取缓存…",
        "读取缓存失败"
      );
    }
    async function xa() {
      window.confirm("确定清空本扩展的音频缓存吗？") && await z(
        async () => {
          await jr(), C.value = 0, S.value = 0, h("已清空音频缓存");
        },
        "正在清空缓存…",
        "清空缓存失败"
      );
    }
    function Ta() {
      window.confirm("确定恢复默认设置吗？当前映射和密钥都会被清空。") && (Object.assign(s, Tt(It)), Object.assign(f, No()), h("已恢复默认设置"));
    }
    function Ea() {
      nt.value.includes(s.localGsviLanguage) || (s.localGsviLanguage = "", s.localGsviEmotion = "");
    }
    function wa(_) {
      return ko(f.local_gsvi.voices.find((c) => c.id === _));
    }
    function Sa(_, c) {
      return Oo(
        f.local_gsvi.voices.find((p) => p.id === _),
        c
      );
    }
    return Sl(() => {
      J.value = M(), typeof window.matchMedia == "function" && (Me = window.matchMedia("(prefers-color-scheme: dark)"), Me.addEventListener("change", x));
    }), Al(() => {
      window.clearTimeout(V), Me?.removeEventListener("change", x), Me = null;
    }), ji().catch((_) => I(_, "读取缓存失败")), (_, c) => (N(), k("div", {
      class: "tavern-multi-tts-settings",
      "data-color-scheme": J.value
    }, [
      u("div", Tf, [
        u("div", Ef, [
          u("b", null, B(e.displayName), 1),
          c[55] || (c[55] = u("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" }, null, -1))
        ]),
        u("div", wf, [
          u("div", Sf, [
            u("header", Af, [
              u("h2", If, B(e.displayName), 1),
              u("span", Cf, B(e.version), 1)
            ]),
            u("div", {
              class: ot(["mtts-capsule", {
                "is-online": jt.value.kind === "online",
                "is-connecting": jt.value.kind === "connecting",
                "is-offline": jt.value.kind === "offline"
              }]),
              role: "status",
              "aria-live": "polite"
            }, [
              c[56] || (c[56] = u("span", {
                class: "mtts-dot",
                "aria-hidden": "true"
              }, null, -1)),
              (N(), k("span", {
                key: ft.value,
                class: "mtts-capsule-text mtts-fade",
                title: ft.value
              }, B(ft.value), 9, Mf))
            ], 2),
            r.value ? (N(), k("p", {
              key: r.value,
              class: ot(["mtts-notice mtts-fade", { "is-error": a.value }]),
              role: "status"
            }, B(r.value), 3)) : ze("", !0),
            u("label", Pf, [
              F(u("input", {
                "onUpdate:modelValue": c[0] || (c[0] = (p) => s.enabled = p),
                type: "checkbox"
              }, null, 512), [
                [ci, s.enabled]
              ]),
              c[57] || (c[57] = u("span", null, "启用", -1))
            ]),
            u("div", Nf, [
              u("button", {
                class: ot(["mtts-tab", { "is-active": fe.value }]),
                type: "button",
                role: "tab",
                "aria-label": "MiniMax",
                title: "MiniMax",
                "aria-selected": fe.value,
                onClick: c[1] || (c[1] = (p) => w("minimax"))
              }, " MiniMax ", 10, Rf),
              u("button", {
                class: ot(["mtts-tab", { "is-active": de.value }]),
                type: "button",
                role: "tab",
                "aria-label": "GSVI",
                title: "GSVI",
                "aria-selected": de.value,
                onClick: c[2] || (c[2] = (p) => w("local_gsvi"))
              }, " GSVI ", 10, Vf),
              u("button", {
                class: ot(["mtts-tab", { "is-active": Ee.value }]),
                type: "button",
                role: "tab",
                "aria-label": "IndexTTS",
                title: "IndexTTS",
                "aria-selected": Ee.value,
                onClick: c[3] || (c[3] = (p) => w("index_tts"))
              }, " Index ", 10, kf),
              u("button", {
                class: ot(["mtts-tab", { "is-active": le.value }]),
                type: "button",
                role: "tab",
                "aria-label": "Fish Audio",
                title: "Fish Audio",
                "aria-selected": le.value,
                onClick: c[4] || (c[4] = (p) => w("fish_audio"))
              }, " Fish ", 10, Of)
            ]),
            u("section", Lf, [
              c[87] || (c[87] = u("h3", {
                id: "mtts-service-title",
                class: "mtts-section-title"
              }, "语音服务", -1)),
              fe.value ? (N(), k(K, { key: 0 }, [
                u("div", $f, [
                  c[58] || (c[58] = u("label", {
                    for: "mtts-minimax-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", jf, [
                    F(u("input", {
                      id: "mtts-minimax-secret",
                      "onUpdate:modelValue": c[5] || (c[5] = (p) => s.apiKey = p),
                      class: "text_pole",
                      type: i.apiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, Gf), [
                      [Ks, s.apiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": i.apiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[6] || (c[6] = (p) => i.apiKey = !i.apiKey)
                    }, B(i.apiKey ? "隐藏" : "显示"), 9, Df)
                  ])
                ]),
                u("div", Ff, [
                  u("label", Uf, [
                    c[59] || (c[59] = u("span", { class: "mtts-label" }, "Group ID", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[7] || (c[7] = (p) => s.groupId = p),
                      class: "text_pole",
                      type: "text"
                    }, null, 512), [
                      [oe, s.groupId]
                    ])
                  ]),
                  u("label", Bf, [
                    c[61] || (c[61] = u("span", { class: "mtts-label" }, "区域", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[8] || (c[8] = (p) => s.minimaxRegion = p),
                      class: "text_pole"
                    }, [...c[60] || (c[60] = [
                      u("option", { value: "international" }, "国际", -1),
                      u("option", { value: "beijing" }, "国内", -1)
                    ])], 512), [
                      [ve, s.minimaxRegion]
                    ])
                  ])
                ]),
                u("label", Hf, [
                  c[62] || (c[62] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                  F(u("input", {
                    "onUpdate:modelValue": c[9] || (c[9] = (p) => s.voiceId = p),
                    class: "text_pole",
                    type: "text",
                    placeholder: "未指定角色名时的默认音色"
                  }, null, 512), [
                    [oe, s.voiceId]
                  ])
                ]),
                u("div", Kf, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: l.value,
                    onClick: Un
                  }, " 检查连接 ", 8, zf),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: l.value,
                    onClick: c[10] || (c[10] = (p) => ne(!0))
                  }, " 刷新音色 ", 8, Wf)
                ]),
                Jt.value.length > 0 ? (N(), k("details", Jf, [
                  c[71] || (c[71] = u("summary", null, [
                    u("i", {
                      class: "fa-solid fa-chevron-right mtts-fold-icon",
                      "aria-hidden": "true"
                    }),
                    gt(" 筛选音色 ")
                  ], -1)),
                  u("div", Xf, [
                    u("div", Yf, [
                      u("label", Zf, [
                        c[63] || (c[63] = u("span", { class: "mtts-label" }, "搜索", -1)),
                        F(u("input", {
                          "onUpdate:modelValue": c[11] || (c[11] = (p) => f.minimax.filter.search = p),
                          class: "text_pole",
                          type: "search"
                        }, null, 512), [
                          [oe, f.minimax.filter.search]
                        ])
                      ]),
                      u("label", Qf, [
                        c[65] || (c[65] = u("span", { class: "mtts-label" }, "语言", -1)),
                        F(u("select", {
                          "onUpdate:modelValue": c[12] || (c[12] = (p) => f.minimax.filter.language = p),
                          class: "text_pole"
                        }, [
                          c[64] || (c[64] = u("option", { value: "all" }, "全部语言", -1)),
                          (N(!0), k(K, null, _e(ce.value, (p) => (N(), k("option", {
                            key: p,
                            value: p
                          }, B(p), 9, qf))), 128))
                        ], 512), [
                          [ve, f.minimax.filter.language]
                        ])
                      ]),
                      u("label", ep, [
                        c[67] || (c[67] = u("span", { class: "mtts-label" }, "性别", -1)),
                        F(u("select", {
                          "onUpdate:modelValue": c[13] || (c[13] = (p) => f.minimax.filter.gender = p),
                          class: "text_pole"
                        }, [...c[66] || (c[66] = [
                          u("option", { value: "all" }, "全部性别", -1),
                          u("option", { value: "Female" }, "女声", -1),
                          u("option", { value: "Male" }, "男声", -1),
                          u("option", { value: "Unknown" }, "未标注", -1)
                        ])], 512), [
                          [ve, f.minimax.filter.gender]
                        ])
                      ]),
                      u("label", tp, [
                        c[69] || (c[69] = u("span", { class: "mtts-label" }, "来源", -1)),
                        F(u("select", {
                          "onUpdate:modelValue": c[14] || (c[14] = (p) => f.minimax.filter.source = p),
                          class: "text_pole"
                        }, [...c[68] || (c[68] = [
                          u("option", { value: "all" }, "全部来源", -1),
                          u("option", { value: "system" }, "官方系统", -1),
                          u("option", { value: "voice_cloning" }, "克隆音色", -1),
                          u("option", { value: "voice_generation" }, "生成音色", -1)
                        ])], 512), [
                          [ve, f.minimax.filter.source]
                        ])
                      ])
                    ]),
                    u("label", np, [
                      c[70] || (c[70] = u("span", { class: "mtts-label" }, "从列表填入默认音色", -1)),
                      u("select", {
                        class: "text_pole",
                        value: s.voiceId,
                        onChange: c[15] || (c[15] = (p) => se(p.target.value))
                      }, [
                        u("option", ip, B(Z.value.length) + " 条可选", 1),
                        (N(!0), k(K, null, _e(Z.value, (p) => (N(), k("option", {
                          key: p.id,
                          value: p.id
                        }, B(ht(Vo)(p)), 9, op))), 128))
                      ], 40, sp)
                    ])
                  ])
                ])) : ze("", !0)
              ], 64)) : Ee.value ? (N(), k(K, { key: 1 }, [
                u("div", rp, [
                  u("label", ap, [
                    c[72] || (c[72] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[16] || (c[16] = (p) => s.indexTtsBaseUrl = p),
                      class: "text_pole",
                      type: "url",
                      placeholder: "http://127.0.0.1:7860"
                    }, null, 512), [
                      [oe, s.indexTtsBaseUrl]
                    ])
                  ]),
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: l.value,
                    onClick: Un
                  }, " 检查连接 ", 8, lp)
                ]),
                u("div", cp, [
                  u("label", up, [
                    c[73] || (c[73] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[17] || (c[17] = (p) => s.indexTtsVoiceId = p),
                      class: "text_pole"
                    }, [
                      u("option", dp, B(G.value.length > 0 ? "请选择音色预设" : "先检查连接并拉取音色"), 1),
                      s.indexTtsVoiceId && !G.value.some((p) => p.id === s.indexTtsVoiceId) ? (N(), k("option", {
                        key: 0,
                        value: s.indexTtsVoiceId
                      }, B(s.indexTtsVoiceId), 9, fp)) : ze("", !0),
                      (N(!0), k(K, null, _e(G.value, (p) => (N(), k("option", {
                        key: p.id,
                        value: p.id
                      }, B(p.name), 9, pp))), 128))
                    ], 512), [
                      [ve, s.indexTtsVoiceId]
                    ])
                  ]),
                  u("label", mp, [
                    c[74] || (c[74] = u("span", { class: "mtts-label" }, "语言", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[18] || (c[18] = (p) => s.indexTtsLanguage = p),
                      class: "text_pole"
                    }, [
                      (N(!0), k(K, null, _e(ht(fs), (p) => (N(), k("option", {
                        key: p,
                        value: p
                      }, B(p), 9, hp))), 128))
                    ], 512), [
                      [ve, s.indexTtsLanguage]
                    ])
                  ])
                ])
              ], 64)) : le.value ? (N(), k(K, { key: 2 }, [
                u("div", gp, [
                  c[75] || (c[75] = u("label", {
                    for: "mtts-fish-audio-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", _p, [
                    F(u("input", {
                      id: "mtts-fish-audio-secret",
                      "onUpdate:modelValue": c[19] || (c[19] = (p) => s.fishAudioApiKey = p),
                      class: "text_pole",
                      type: i.fishAudioApiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, vp), [
                      [Ks, s.fishAudioApiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": i.fishAudioApiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[20] || (c[20] = (p) => i.fishAudioApiKey = !i.fishAudioApiKey)
                    }, B(i.fishAudioApiKey ? "隐藏" : "显示"), 9, yp)
                  ])
                ]),
                u("label", bp, [
                  c[76] || (c[76] = u("span", { class: "mtts-label" }, "模型档位", -1)),
                  F(u("select", {
                    "onUpdate:modelValue": c[21] || (c[21] = (p) => s.fishAudioModel = p),
                    class: "text_pole"
                  }, [
                    (N(!0), k(K, null, _e(ht(ki), (p) => (N(), k("option", {
                      key: p,
                      value: p
                    }, B(o[p]), 9, xp))), 128))
                  ], 512), [
                    [ve, s.fishAudioModel]
                  ])
                ]),
                u("label", Tp, [
                  c[77] || (c[77] = u("span", { class: "mtts-label" }, "默认音色模型 ID", -1)),
                  F(u("input", {
                    "onUpdate:modelValue": c[22] || (c[22] = (p) => s.fishAudioReferenceId = p),
                    class: "text_pole",
                    type: "text",
                    list: "fish-audio-voice-suggestions",
                    placeholder: "可输入公共模型 ID"
                  }, null, 512), [
                    [oe, s.fishAudioReferenceId]
                  ])
                ]),
                u("datalist", Ep, [
                  (N(!0), k(K, null, _e(Y.value, (p) => (N(), k("option", {
                    key: p.id,
                    value: p.id
                  }, B(p.name), 9, wp))), 128))
                ]),
                c[78] || (c[78] = u("p", { class: "mtts-hint" }, " 可从 Fish Audio 音色页面复制模型 ID；“拉取模型”只读取当前账号自己的模型。 ", -1)),
                u("div", Sp, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: l.value,
                    onClick: Un
                  }, " 检查连接 ", 8, Ap),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: l.value,
                    onClick: c[23] || (c[23] = (p) => ne(!0))
                  }, " 拉取模型 ", 8, Ip)
                ])
              ], 64)) : de.value ? (N(), k(K, { key: 3 }, [
                u("div", Cp, [
                  u("label", Mp, [
                    c[79] || (c[79] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[24] || (c[24] = (p) => s.localGsviBaseUrl = p),
                      class: "text_pole",
                      type: "url",
                      placeholder: "http://127.0.0.1:9880"
                    }, null, 512), [
                      [oe, s.localGsviBaseUrl]
                    ])
                  ]),
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: l.value,
                    onClick: Un
                  }, " 检查连接 ", 8, Pp)
                ]),
                u("div", Np, [
                  u("label", Rp, [
                    c[80] || (c[80] = u("span", { class: "mtts-label" }, "默认模型", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[25] || (c[25] = (p) => s.localGsviModel = p),
                      class: "text_pole",
                      onChange: Ea
                    }, [
                      u("option", Vp, B($.value.length > 0 ? "请选择" : "先检查连接并拉取模型"), 1),
                      (N(!0), k(K, null, _e($.value, (p) => (N(), k("option", {
                        key: p.id,
                        value: p.id
                      }, B(p.name), 9, kp))), 128))
                    ], 544), [
                      [ve, s.localGsviModel]
                    ])
                  ]),
                  u("label", Op, [
                    c[82] || (c[82] = u("span", { class: "mtts-label" }, "语种", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[26] || (c[26] = (p) => s.localGsviLanguage = p),
                      class: "text_pole"
                    }, [
                      c[81] || (c[81] = u("option", { value: "" }, "请选择", -1)),
                      (N(!0), k(K, null, _e(nt.value, (p) => (N(), k("option", {
                        key: p,
                        value: p
                      }, B(p), 9, Lp))), 128))
                    ], 512), [
                      [ve, s.localGsviLanguage]
                    ])
                  ]),
                  u("label", $p, [
                    c[84] || (c[84] = u("span", { class: "mtts-label" }, "情绪", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[27] || (c[27] = (p) => s.localGsviEmotion = p),
                      class: "text_pole"
                    }, [
                      c[83] || (c[83] = u("option", { value: "" }, "请选择", -1)),
                      (N(!0), k(K, null, _e(be.value, (p) => (N(), k("option", {
                        key: p,
                        value: p
                      }, B(p), 9, jp))), 128))
                    ], 512), [
                      [ve, s.localGsviEmotion]
                    ])
                  ])
                ])
              ], 64)) : ze("", !0),
              u("div", Gp, [
                u("label", Dp, [
                  c[86] || (c[86] = u("span", { class: "mtts-label" }, "试听语言", -1)),
                  F(u("select", {
                    "onUpdate:modelValue": c[28] || (c[28] = (p) => s.testLanguage = p),
                    class: "text_pole"
                  }, [...c[85] || (c[85] = [
                    u("option", { value: "ja" }, "日语", -1),
                    u("option", { value: "zh" }, "中文", -1),
                    u("option", { value: "en" }, "英语", -1)
                  ])], 512), [
                    [ve, s.testLanguage]
                  ])
                ]),
                u("button", {
                  class: "mtts-btn mtts-btn-secondary",
                  type: "button",
                  disabled: l.value,
                  onClick: c[29] || (c[29] = (p) => mn())
                }, B(Fe.value), 9, Fp)
              ])
            ]),
            u("section", Up, [
              u("div", Bp, [
                u("h3", Hp, [
                  c[88] || (c[88] = gt(" 角色映射 ", -1)),
                  u("span", Kp, B(xe.value), 1)
                ]),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: ge
                }, " + 添加角色 ")
              ]),
              xe.value === 0 ? (N(), k("div", zp, [
                c[89] || (c[89] = u("p", { class: "mtts-empty-title" }, "还没有角色映射", -1)),
                c[90] || (c[90] = u("p", { class: "mtts-empty-copy" }, [
                  gt(" 添加角色后，带有 "),
                  u("code", null, '<say char="角色名">'),
                  gt(" 的台词才会生成语音。 ")
                ], -1)),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: ge
                }, " ＋添加第一个角色 ")
              ])) : (N(), k(K, { key: 1 }, [
                fe.value ? (N(!0), k(K, { key: 0 }, _e(s.characterMappings, (p, Q) => (N(), k("article", {
                  key: `mm-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", Wp, [
                    c[91] || (c[91] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Jp), [
                      [oe, p.characterName]
                    ])
                  ]),
                  u("label", Xp, [
                    c[92] || (c[92] = u("span", { class: "mtts-label" }, "音色 ID", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.minimaxVoiceId = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Yp), [
                      [oe, p.minimaxVoiceId]
                    ])
                  ]),
                  Jt.value.length > 0 ? (N(), k("label", Zp, [
                    c[94] || (c[94] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                    u("select", {
                      class: "text_pole",
                      value: p.minimaxVoiceId,
                      onChange: (L) => p.minimaxVoiceId = L.target.value
                    }, [
                      c[93] || (c[93] = u("option", { value: "" }, "从列表选择", -1)),
                      (N(!0), k(K, null, _e(Z.value, (L) => (N(), k("option", {
                        key: L.id,
                        value: L.id
                      }, B(ht(Vo)(L)), 9, qp))), 128))
                    ], 40, Qp)
                  ])) : ze("", !0),
                  u("div", em, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: l.value,
                      onClick: (L) => mn(p.characterName)
                    }, " 试听 ", 8, tm),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => ye(Q)
                    }, " 删除 ", 8, nm)
                  ])
                ]))), 128)) : Ee.value ? (N(!0), k(K, { key: 1 }, _e(s.indexTtsCharacterMappings, (p, Q) => (N(), k("article", {
                  key: `index-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", sm, [
                    c[95] || (c[95] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, im), [
                      [oe, p.characterName]
                    ])
                  ]),
                  u("div", om, [
                    u("label", rm, [
                      c[96] || (c[96] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": (L) => p.indexTtsVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", lm, B(G.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        p.indexTtsVoiceId && !G.value.some((L) => L.id === p.indexTtsVoiceId) ? (N(), k("option", {
                          key: 0,
                          value: p.indexTtsVoiceId
                        }, B(p.indexTtsVoiceId), 9, cm)) : ze("", !0),
                        (N(!0), k(K, null, _e(G.value, (L) => (N(), k("option", {
                          key: L.id,
                          value: L.id
                        }, B(L.name), 9, um))), 128))
                      ], 8, am), [
                        [ve, p.indexTtsVoiceId]
                      ])
                    ]),
                    u("label", dm, [
                      c[97] || (c[97] = u("span", { class: "mtts-label" }, "语言", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": (L) => p.indexTtsLanguage = L,
                        class: "text_pole"
                      }, [
                        (N(!0), k(K, null, _e(ht(fs), (L) => (N(), k("option", {
                          key: L,
                          value: L
                        }, B(L), 9, pm))), 128))
                      ], 8, fm), [
                        [ve, p.indexTtsLanguage]
                      ])
                    ])
                  ]),
                  u("div", mm, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: l.value,
                      onClick: (L) => mn(p.characterName)
                    }, " 试听 ", 8, hm),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => ye(Q)
                    }, " 删除 ", 8, gm)
                  ])
                ]))), 128)) : le.value ? (N(!0), k(K, { key: 2 }, _e(s.fishAudioCharacterMappings, (p, Q) => (N(), k("article", {
                  key: `fish-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", _m, [
                    c[98] || (c[98] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, vm), [
                      [oe, p.characterName]
                    ])
                  ]),
                  u("label", ym, [
                    c[99] || (c[99] = u("span", { class: "mtts-label" }, "Fish Audio 音色模型 ID", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.fishAudioReferenceId = L,
                      class: "text_pole",
                      type: "text",
                      list: "fish-audio-voice-suggestions"
                    }, null, 8, bm), [
                      [oe, p.fishAudioReferenceId]
                    ])
                  ]),
                  u("div", xm, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: l.value,
                      onClick: (L) => mn(p.characterName)
                    }, " 试听 ", 8, Tm),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => ye(Q)
                    }, " 删除 ", 8, Em)
                  ])
                ]))), 128)) : de.value ? (N(!0), k(K, { key: 3 }, _e(s.gsviCharacterMappings, (p, Q) => (N(), k("article", {
                  key: `gsvi-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", wm, [
                    c[100] || (c[100] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": (L) => p.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Sm), [
                      [oe, p.characterName]
                    ])
                  ]),
                  u("div", Am, [
                    u("label", Im, [
                      c[101] || (c[101] = u("span", { class: "mtts-label" }, "模型", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": (L) => p.gsviVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", Mm, B($.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        (N(!0), k(K, null, _e($.value, (L) => (N(), k("option", {
                          key: L.id,
                          value: L.id
                        }, B(L.name), 9, Pm))), 128))
                      ], 8, Cm), [
                        [ve, p.gsviVoiceId]
                      ])
                    ]),
                    u("label", Nm, [
                      c[103] || (c[103] = u("span", { class: "mtts-label" }, "语种", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": (L) => p.gsviLanguage = L,
                        class: "text_pole"
                      }, [
                        c[102] || (c[102] = u("option", { value: "" }, "请选择", -1)),
                        (N(!0), k(K, null, _e(wa(p.gsviVoiceId), (L) => (N(), k("option", {
                          key: L,
                          value: L
                        }, B(L), 9, Vm))), 128))
                      ], 8, Rm), [
                        [ve, p.gsviLanguage]
                      ])
                    ]),
                    u("label", km, [
                      c[105] || (c[105] = u("span", { class: "mtts-label" }, "情绪", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": (L) => p.gsviEmotion = L,
                        class: "text_pole"
                      }, [
                        c[104] || (c[104] = u("option", { value: "" }, "请选择", -1)),
                        (N(!0), k(K, null, _e(Sa(p.gsviVoiceId, p.gsviLanguage), (L) => (N(), k("option", {
                          key: L,
                          value: L
                        }, B(L), 9, Lm))), 128))
                      ], 8, Om), [
                        [ve, p.gsviEmotion]
                      ])
                    ])
                  ]),
                  u("div", $m, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: l.value,
                      onClick: (L) => mn(p.characterName)
                    }, " 试听 ", 8, jm),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => ye(Q)
                    }, " 删除 ", 8, Gm)
                  ])
                ]))), 128)) : ze("", !0),
                $e.value.length > 0 ? (N(), k("p", Dm, " 重复角色名：" + B($e.value.join("、")) + "，最后一条完整映射生效。 ", 1)) : ze("", !0)
              ], 64))
            ]),
            u("details", Fm, [
              c[110] || (c[110] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                gt(" 映射方案（可选） ")
              ], -1)),
              u("div", Um, [
                c[109] || (c[109] = u("p", { class: "mtts-hint" }, "角色映射会自动保存；这里仅用于保存多套可切换方案。", -1)),
                u("label", Bm, [
                  c[106] || (c[106] = u("span", { class: "mtts-label" }, "方案名称", -1)),
                  F(u("input", {
                    "onUpdate:modelValue": c[30] || (c[30] = (p) => d.value = p),
                    class: "text_pole",
                    type: "text",
                    placeholder: "日语角色组"
                  }, null, 512), [
                    [oe, d.value]
                  ])
                ]),
                u("div", { class: "mtts-actions" }, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    onClick: Ue
                  }, " 保存当前方案 ")
                ]),
                u("label", Hm, [
                  c[108] || (c[108] = u("span", { class: "mtts-label" }, "选择已有方案", -1)),
                  F(u("select", {
                    "onUpdate:modelValue": c[31] || (c[31] = (p) => g.value = p),
                    class: "text_pole"
                  }, [
                    c[107] || (c[107] = u("option", { value: "" }, "请选择方案", -1)),
                    (N(!0), k(K, null, _e(we.value, (p) => (N(), k("option", {
                      key: p.name,
                      value: p.name
                    }, B(p.name) + "（" + B(p.mappings.length) + "） ", 9, Km))), 128))
                  ], 512), [
                    [ve, g.value]
                  ])
                ]),
                u("div", zm, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: !g.value,
                    onClick: Be
                  }, " 载入方案 ", 8, Wm),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: !g.value,
                    onClick: Gt
                  }, " 删除方案 ", 8, Jm)
                ]),
                u("p", Xm, B(y.value ? `当前对话：${y.value.name} · ${Le.value ? `已绑定方案：${Le.value}` : "未绑定方案"}` : "当前未打开对话"), 1),
                u("div", Ym, [
                  u("button", {
                    type: "button",
                    class: "mtts-btn mtts-btn-secondary",
                    disabled: !te.value,
                    onClick: Dn
                  }, " 绑定选中方案到当前对话 ", 8, Zm),
                  u("button", {
                    type: "button",
                    class: "mtts-btn mtts-btn-secondary",
                    disabled: !Le.value,
                    onClick: Pe
                  }, " 解除当前对话绑定 ", 8, Qm)
                ]),
                u("div", qm, [
                  u("button", {
                    type: "button",
                    class: "mtts-btn mtts-btn-secondary",
                    onClick: He
                  }, " 导出方案配置 "),
                  u("button", {
                    type: "button",
                    class: "mtts-btn mtts-btn-secondary",
                    disabled: R.value,
                    onClick: c[32] || (c[32] = (p) => E.value?.click())
                  }, B(R.value ? "正在读取方案…" : "导入方案配置"), 9, eh),
                  u("input", {
                    ref_key: "import_input",
                    ref: E,
                    type: "file",
                    accept: ".json,application/json",
                    hidden: "",
                    onChange: Fn,
                    onCancel: pn
                  }, null, 544)
                ])
              ])
            ]),
            u("details", th, [
              c[115] || (c[115] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                gt(" 提示词注入 ")
              ], -1)),
              u("div", nh, [
                u("label", sh, [
                  F(u("input", {
                    "onUpdate:modelValue": c[33] || (c[33] = (p) => s.injectEnabled = p),
                    type: "checkbox"
                  }, null, 512), [
                    [ci, s.injectEnabled]
                  ]),
                  c[111] || (c[111] = u("span", null, "注入 <say> 提示", -1))
                ]),
                u("label", ih, [
                  u("span", oh, "注入深度 D" + B(s.injectDepth), 1),
                  F(u("input", {
                    "onUpdate:modelValue": c[34] || (c[34] = (p) => s.injectDepth = p),
                    type: "range",
                    min: "0",
                    max: "10",
                    step: "1"
                  }, null, 512), [
                    [
                      oe,
                      s.injectDepth,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                u("label", rh, [
                  c[113] || (c[113] = u("span", { class: "mtts-label" }, "注入角色", -1)),
                  F(u("select", {
                    "onUpdate:modelValue": c[35] || (c[35] = (p) => s.injectRole = p),
                    class: "text_pole"
                  }, [...c[112] || (c[112] = [
                    u("option", { value: "system" }, "系统 (system)", -1),
                    u("option", { value: "user" }, "用户 (user)", -1),
                    u("option", { value: "assistant" }, "助手 (assistant)", -1)
                  ])], 512), [
                    [ve, s.injectRole]
                  ])
                ]),
                u("label", ah, [
                  c[114] || (c[114] = u("span", { class: "mtts-label" }, "注入模板", -1)),
                  Ee.value ? F((N(), k("textarea", {
                    key: 0,
                    "onUpdate:modelValue": c[36] || (c[36] = (p) => s.indexTtsInjectTemplate = p),
                    class: "text_pole mtts-inject-template",
                    rows: "12"
                  }, null, 512)), [
                    [oe, s.indexTtsInjectTemplate]
                  ]) : le.value ? F((N(), k("textarea", {
                    key: 1,
                    "onUpdate:modelValue": c[37] || (c[37] = (p) => s.fishAudioInjectTemplate = p),
                    class: "text_pole mtts-inject-template",
                    rows: "18"
                  }, null, 512)), [
                    [oe, s.fishAudioInjectTemplate]
                  ]) : F((N(), k("textarea", {
                    key: 2,
                    "onUpdate:modelValue": c[38] || (c[38] = (p) => s.injectTemplate = p),
                    class: "text_pole mtts-inject-template",
                    rows: "5"
                  }, null, 512)), [
                    [oe, s.injectTemplate]
                  ])
                ])
              ])
            ]),
            u("details", lh, [
              c[120] || (c[120] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                gt(" 生成与缓存 ")
              ], -1)),
              u("div", ch, [
                u("label", uh, [
                  c[117] || (c[117] = u("span", { class: "mtts-label" }, "提前生成（不自动播放）", -1)),
                  F(u("select", {
                    "onUpdate:modelValue": c[39] || (c[39] = (p) => s.prefetchMode = p),
                    class: "text_pole"
                  }, [...c[116] || (c[116] = [
                    u("option", { value: "manual" }, "手动点击再生成", -1),
                    u("option", { value: "auto_all" }, "提前生成全部台词", -1),
                    u("option", { value: "auto_first_n" }, "提前生成前 N 句", -1)
                  ])], 512), [
                    [ve, s.prefetchMode]
                  ])
                ]),
                s.prefetchMode !== "manual" ? (N(), k("div", dh, [
                  s.prefetchMode === "auto_first_n" ? (N(), k("label", fh, [
                    c[118] || (c[118] = u("span", { class: "mtts-label" }, "提前生成句数", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[40] || (c[40] = (p) => s.prefetchFirstCount = p),
                      class: "text_pole",
                      type: "number",
                      min: "1",
                      max: "10"
                    }, null, 512), [
                      [
                        oe,
                        s.prefetchFirstCount,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])) : ze("", !0),
                  u("label", ph, [
                    c[119] || (c[119] = u("span", { class: "mtts-label" }, "同时生成数", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[41] || (c[41] = (p) => s.maxConcurrency = p),
                      class: "text_pole",
                      type: "number",
                      min: "1",
                      max: "10"
                    }, null, 512), [
                      [
                        oe,
                        s.maxConcurrency,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ])) : ze("", !0),
                s.prefetchMode !== "manual" ? (N(), k("p", mh, " 同时生成数仅云端引擎生效，本地引擎自动排队防爆显存。 ")) : ze("", !0),
                u("p", hh, " 缓存 " + B(C.value) + " 条 / " + B(Ve.value) + "，上限 100 条或 50MB。 ", 1),
                u("div", gh, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: l.value,
                    onClick: ji
                  }, " 刷新缓存 ", 8, _h),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: l.value,
                    onClick: xa
                  }, " 清空缓存 ", 8, vh)
                ])
              ])
            ]),
            u("details", yh, [
              c[127] || (c[127] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                gt(" 高级设置 ")
              ], -1)),
              u("div", bh, [
                fe.value ? (N(), k(K, { key: 0 }, [
                  u("label", xh, [
                    c[121] || (c[121] = u("span", { class: "mtts-label" }, "模型", -1)),
                    F(u("select", {
                      "onUpdate:modelValue": c[42] || (c[42] = (p) => s.model = p),
                      class: "text_pole"
                    }, [
                      (N(!0), k(K, null, _e(ht(Hr), (p) => (N(), k("option", {
                        key: p,
                        value: p
                      }, B(p), 9, Th))), 128))
                    ], 512), [
                      [ve, s.model]
                    ])
                  ]),
                  u("label", Eh, [
                    u("span", wh, "语速 " + B(s.speed.toFixed(2)), 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[43] || (c[43] = (p) => s.speed = p),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        oe,
                        s.speed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", Sh, [
                    u("span", Ah, "音量 " + B(s.vol.toFixed(2)), 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[44] || (c[44] = (p) => s.vol = p),
                      type: "range",
                      min: "0",
                      max: "10",
                      step: "0.1"
                    }, null, 512), [
                      [
                        oe,
                        s.vol,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : de.value ? (N(), k(K, { key: 1 }, [
                  u("label", Ih, [
                    u("span", Ch, "语速 " + B(s.speed.toFixed(2)), 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[45] || (c[45] = (p) => s.speed = p),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        oe,
                        s.speed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("div", Mh, [
                    c[122] || (c[122] = u("label", {
                      for: "mtts-gsvi-secret",
                      class: "mtts-label"
                    }, "访问令牌（无则留空）", -1)),
                    u("div", Ph, [
                      F(u("input", {
                        id: "mtts-gsvi-secret",
                        "onUpdate:modelValue": c[46] || (c[46] = (p) => s.localGsviAuthToken = p),
                        class: "text_pole",
                        type: i.localGsviAuthToken ? "text" : "password",
                        autocomplete: "off",
                        spellcheck: "false"
                      }, null, 8, Nh), [
                        [Ks, s.localGsviAuthToken]
                      ]),
                      u("button", {
                        type: "button",
                        class: "mtts-btn mtts-btn-secondary",
                        "aria-label": i.localGsviAuthToken ? "隐藏访问令牌" : "显示访问令牌",
                        onClick: c[47] || (c[47] = (p) => i.localGsviAuthToken = !i.localGsviAuthToken)
                      }, B(i.localGsviAuthToken ? "隐藏" : "显示"), 9, Rh)
                    ])
                  ]),
                  u("div", Vh, [
                    u("label", kh, [
                      c[123] || (c[123] = u("span", { class: "mtts-label" }, "文本语言", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": c[48] || (c[48] = (p) => s.localGsviTextLang = p),
                        class: "text_pole"
                      }, [
                        (N(!0), k(K, null, _e(ht(mf), (p) => (N(), k("option", {
                          key: p,
                          value: p
                        }, B(p), 9, Oh))), 128))
                      ], 512), [
                        [ve, s.localGsviTextLang]
                      ])
                    ]),
                    u("label", Lh, [
                      c[124] || (c[124] = u("span", { class: "mtts-label" }, "长句切分方式", -1)),
                      F(u("select", {
                        "onUpdate:modelValue": c[49] || (c[49] = (p) => s.localGsviTextSplitMethod = p),
                        class: "text_pole"
                      }, [
                        (N(!0), k(K, null, _e(ht(hf), (p) => (N(), k("option", {
                          key: p,
                          value: p
                        }, B(p), 9, $h))), 128))
                      ], 512), [
                        [ve, s.localGsviTextSplitMethod]
                      ])
                    ])
                  ]),
                  u("label", jh, [
                    u("span", Gh, "批处理大小（Batch " + B(s.localGsviBatchSize) + "，显存小保持 1）", 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[50] || (c[50] = (p) => s.localGsviBatchSize = p),
                      type: "range",
                      min: "1",
                      max: "8",
                      step: "1"
                    }, null, 512), [
                      [
                        oe,
                        s.localGsviBatchSize,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : Ee.value ? (N(), k(K, { key: 2 }, [
                  u("label", Dh, [
                    u("span", Fh, "时长系数 " + B(s.indexTtsDurationFactor.toFixed(2)), 1),
                    c[125] || (c[125] = u("p", { class: "mtts-hint" }, "快 ← 不变 → 慢，与 IndexTTS WebUI 相同", -1)),
                    F(u("input", {
                      "onUpdate:modelValue": c[51] || (c[51] = (p) => s.indexTtsDurationFactor = p),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.01"
                    }, null, 512), [
                      [
                        oe,
                        s.indexTtsDurationFactor,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", Uh, [
                    u("span", Bh, "情绪强度 " + B(s.indexTtsEmoWeight.toFixed(2)), 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[52] || (c[52] = (p) => s.indexTtsEmoWeight = p),
                      type: "range",
                      min: "0",
                      max: "1",
                      step: "0.01"
                    }, null, 512), [
                      [
                        oe,
                        s.indexTtsEmoWeight,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : le.value ? (N(), k(K, { key: 3 }, [
                  u("label", Hh, [
                    u("span", Kh, "语速 " + B(s.fishAudioSpeed.toFixed(2)), 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[53] || (c[53] = (p) => s.fishAudioSpeed = p),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        oe,
                        s.fishAudioSpeed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", zh, [
                    u("span", Wh, "音量 " + B(s.fishAudioVolume.toFixed(2)) + " dB", 1),
                    F(u("input", {
                      "onUpdate:modelValue": c[54] || (c[54] = (p) => s.fishAudioVolume = p),
                      class: "text_pole",
                      type: "number",
                      step: "0.1"
                    }, null, 512), [
                      [
                        oe,
                        s.fishAudioVolume,
                        void 0,
                        { number: !0 }
                      ]
                    ]),
                    c[126] || (c[126] = u("p", { class: "mtts-hint" }, "按 dB 调节音量（0 为原音量，正数加大、负数减小）。", -1))
                  ])
                ], 64)) : ze("", !0),
                u("div", { class: "mtts-actions" }, [
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    onClick: Ta
                  }, " 恢复默认 ")
                ])
              ])
            ]),
            u("p", {
              class: ot(["mtts-savebar", {
                "is-saved": j.value === "saved",
                "is-error": j.value === "error"
              }]),
              role: "status",
              "aria-live": "polite"
            }, [
              (N(), k("span", {
                key: j.value,
                class: "mtts-fade"
              }, B($i.value), 1))
            ], 2)
          ])
        ])
      ])
    ], 8, xf));
  }
});
let vn = null, ei = null, Qt = null, Cn = null;
function Xh() {
  return Tt(ba().readRawSettings());
}
function Yh() {
  return Cn ??= nf({
    ...cf(Xh),
    syncChatTarget(e, t) {
      Qt?.syncChatTarget(e, t);
    }
  }), Cn;
}
function dn() {
  return Qt || (Qt = yu(
    ba(),
    {
      mount(e, t) {
        vn?.unmount(), vn = Lc(Jh, {
          displayName: Qc,
          version: qc,
          settings: t,
          onSettingsChange(n) {
            Qt?.updateSettings(n);
          }
        }), ei = vn.mount(e);
      },
      syncChatTarget(e, t) {
        ei?.syncChatTarget(e, t);
      },
      unmount() {
        vn?.unmount(), vn = null, ei = null;
      }
    },
    {
      stopPlayback: Gr,
      clearCache: jr,
      startRuntime: () => Yh().start(),
      stopRuntime: () => Cn?.stop(),
      syncInjection: () => Cn?.syncInjection(),
      refreshDecorations: () => Cn?.refreshDecorations()
    }
  ), Qt);
}
async function fn(e, t) {
  try {
    await t();
  } catch (n) {
    const s = n instanceof Error ? n.message : String(n);
    throw console.error(`${Ce} ${e} failed: ${s}`), n;
  }
}
async function Zh() {
  await fn("onInstall", () => dn().install());
}
async function Qh() {
  await fn("onActivate", () => dn().activate());
}
async function qh() {
  await fn("onEnable", () => dn().activate());
}
async function eg() {
  await fn("onDisable", () => dn().disable());
}
async function tg() {
  await fn("onClean", () => dn().clean());
}
async function ng() {
  await fn("onDelete", () => dn().delete());
}
export {
  Qh as onActivate,
  tg as onClean,
  ng as onDelete,
  eg as onDisable,
  qh as onEnable,
  Zh as onInstall
};
//# sourceMappingURL=index.js.map
