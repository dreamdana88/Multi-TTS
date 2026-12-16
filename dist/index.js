// @__NO_SIDE_EFFECTS__
function oi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const pe = {}, Xt = [], Ft = () => {
}, yo = () => !1, as = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ls = (e) => e.startsWith("onUpdate:"), Ze = Object.assign, bo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, qr = Object.prototype.hasOwnProperty, ue = (e, t) => qr.call(e, t), X = Array.isArray, Yt = (e) => Nn(e) === "[object Map]", on = (e) => Nn(e) === "[object Set]", wi = (e) => Nn(e) === "[object Date]", le = (e) => typeof e == "function", be = (e) => typeof e == "string", it = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", xo = (e) => (me(e) || le(e)) && le(e.then) && le(e.catch), To = Object.prototype.toString, Nn = (e) => To.call(e), ea = (e) => Nn(e).slice(8, -1), Eo = (e) => Nn(e) === "[object Object]", ri = (e) => be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, gn = /* @__PURE__ */ oi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), cs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, ta = /-\w/g, Je = cs(
  (e) => e.replace(ta, (t) => t.slice(1).toUpperCase())
), na = /\B([A-Z])/g, Ht = cs(
  (e) => e.replace(na, "-$1").toLowerCase()
), wo = cs((e) => e.charAt(0).toUpperCase() + e.slice(1)), xs = cs(
  (e) => e ? `on${wo(e)}` : ""
), st = (e, t) => !Object.is(e, t), Wn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, So = (e, t, n, s = !1) => {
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
function ai(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = be(s) ? ra(s) : ai(s);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (be(e) || me(e))
    return e;
}
const sa = /;(?![^(]*\))/g, ia = /:([^]+)/, oa = /\/\*[^]*?\*\//g;
function ra(e) {
  const t = {};
  return e.replace(oa, "").split(sa).forEach((n) => {
    if (n) {
      const s = n.split(ia);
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
const aa = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", la = /* @__PURE__ */ oi(aa);
function Ao(e) {
  return !!e || e === "";
}
function ca(e, t) {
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
    return n && s ? ca(e, t) : !1;
  if (n = me(e), s = me(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, o = Object.keys(t).length;
    if (i !== o)
      return !1;
    for (const a in e) {
      const r = e.hasOwnProperty(a), l = t.hasOwnProperty(a);
      if (r && !l || !r && l || !Rt(e[a], t[a]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function li(e, t) {
  return e.findIndex((n) => Rt(n, t));
}
const Io = (e) => !!(e && e.__v_isRef === !0), U = (e) => be(e) ? e : e == null ? "" : X(e) || me(e) && (e.toString === To || !le(e.toString)) ? Io(e) ? U(e.value) : JSON.stringify(e, Mo, 2) : String(e), Mo = (e, t) => Io(t) ? Mo(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], o) => (n[Ts(s, o) + " =>"] = i, n),
    {}
  )
} : on(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ts(n))
} : it(t) ? Ts(t) : me(t) && !X(t) && !Eo(t) ? String(t) : t, Ts = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    it(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let we;
class ua {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && we && (we.active ? (this.parent = we, this.index = (we.scopes || (we.scopes = [])).push(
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
      const n = we;
      try {
        return we = this, t();
      } finally {
        we = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = we, we = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (we === this)
        we = this.prevScope;
      else {
        let t = we;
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
function da() {
  return we;
}
let fe;
const Es = /* @__PURE__ */ new WeakSet();
class Co {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, we && (we.active ? we.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Es.has(this) && (Es.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ro(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ai(this), No(this);
    const t = fe, n = Xe;
    fe = this, Xe = !0;
    try {
      return this.fn();
    } finally {
      Vo(this), fe = t, Xe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        di(t);
      this.deps = this.depsTail = void 0, Ai(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Es.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let Po = 0, _n, vn;
function Ro(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = vn, vn = e;
    return;
  }
  e.next = _n, _n = e;
}
function ci() {
  Po++;
}
function ui() {
  if (--Po > 0)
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
function No(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Vo(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), di(s), fa(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function js(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ko(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ko(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === En) || (e.globalVersion = En, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !js(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = fe, s = Xe;
  fe = e, Xe = !0;
  try {
    No(e);
    const i = e.fn(e._value);
    (t.version === 0 || st(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    fe = n, Xe = s, Vo(e), e.flags &= -3;
  }
}
function di(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      di(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function fa(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Xe = !0;
const Lo = [];
function Nt() {
  Lo.push(Xe), Xe = !1;
}
function Vt() {
  const e = Lo.pop();
  Xe = e === void 0 ? !0 : e;
}
function Ai(e) {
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
let En = 0;
class pa {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class fi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!fe || !Xe || fe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== fe)
      n = this.activeLink = new pa(fe, this), fe.deps ? (n.prevDep = fe.depsTail, fe.depsTail.nextDep = n, fe.depsTail = n) : fe.deps = fe.depsTail = n, Oo(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = fe.depsTail, n.nextDep = void 0, fe.depsTail.nextDep = n, fe.depsTail = n, fe.deps === n && (fe.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, En++, this.notify(t);
  }
  notify(t) {
    ci();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ui();
    }
  }
}
function Oo(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Oo(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Bs = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ Symbol(
  ""
), Hs = /* @__PURE__ */ Symbol(
  ""
), wn = /* @__PURE__ */ Symbol(
  ""
);
function Se(e, t, n) {
  if (Xe && fe) {
    let s = Bs.get(e);
    s || Bs.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new fi()), i.map = s, i.key = n), i.track();
  }
}
function mt(e, t, n, s, i, o) {
  const a = Bs.get(e);
  if (!a) {
    En++;
    return;
  }
  const r = (l) => {
    l && l.trigger();
  };
  if (ci(), t === "clear")
    a.forEach(r);
  else {
    const l = X(e), m = l && ri(n);
    if (l && n === "length") {
      const d = Number(s);
      a.forEach((g, y) => {
        (y === "length" || y === wn || !it(y) && y >= d) && r(g);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && r(a.get(n)), m && r(a.get(wn)), t) {
        case "add":
          l ? m && r(a.get("length")) : (r(a.get(Ut)), Yt(e) && r(a.get(Hs)));
          break;
        case "delete":
          l || (r(a.get(Ut)), Yt(e) && r(a.get(Hs)));
          break;
        case "set":
          Yt(e) && r(a.get(Ut));
          break;
      }
  }
  ui();
}
function Kt(e) {
  const t = /* @__PURE__ */ oe(e);
  return t === e ? t : (Se(t, "iterate", wn), /* @__PURE__ */ Be(e) ? t : t.map(Ye));
}
function fs(e) {
  return Se(e = /* @__PURE__ */ oe(e), "iterate", wn), e;
}
function tt(e, t) {
  return /* @__PURE__ */ yt(e) ? tn(/* @__PURE__ */ jt(e) ? Ye(t) : t) : Ye(t);
}
const ma = {
  __proto__: null,
  [Symbol.iterator]() {
    return ws(this, Symbol.iterator, (e) => tt(this, e));
  },
  concat(...e) {
    return Kt(this).concat(
      ...e.map((t) => X(t) ? Kt(t) : t)
    );
  },
  entries() {
    return ws(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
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
    return Ss(this, "includes", e);
  },
  indexOf(...e) {
    return Ss(this, "indexOf", e);
  },
  join(e) {
    return Kt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ss(this, "lastIndexOf", e);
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
    return Ii(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ii(this, "reduceRight", e, t);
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
    return ws(this, "values", (e) => tt(this, e));
  }
};
function ws(e, t, n) {
  const s = fs(e), i = s[t]();
  return s !== e && !/* @__PURE__ */ Be(e) && (i._next = i.next, i.next = () => {
    const o = i._next();
    return o.done || (o.value = n(o.value)), o;
  }), i;
}
const ha = Array.prototype;
function at(e, t, n, s, i, o) {
  const a = fs(e), r = a !== e && !/* @__PURE__ */ Be(e), l = a[t];
  if (l !== ha[t]) {
    const g = l.apply(e, o);
    return r ? Ye(g) : g;
  }
  let m = n;
  a !== e && (r ? m = function(g, y) {
    return n.call(this, tt(e, g), y, e);
  } : n.length > 2 && (m = function(g, y) {
    return n.call(this, g, y, e);
  }));
  const d = l.call(a, m, s);
  return r && i ? i(d) : d;
}
function Ii(e, t, n, s) {
  const i = fs(e), o = i !== e && !/* @__PURE__ */ Be(e);
  let a = n, r = !1;
  i !== e && (o ? (r = s.length === 0, a = function(m, d, g) {
    return r && (r = !1, m = tt(e, m)), n.call(this, m, tt(e, d), g, e);
  }) : n.length > 3 && (a = function(m, d, g) {
    return n.call(this, m, d, g, e);
  }));
  const l = i[t](a, ...s);
  return r ? tt(e, l) : l;
}
function Ss(e, t, n) {
  const s = /* @__PURE__ */ oe(e);
  Se(s, "iterate", wn);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ hi(n[0]) ? (n[0] = /* @__PURE__ */ oe(n[0]), s[t](...n)) : i;
}
function cn(e, t, n = []) {
  Nt(), ci();
  const s = (/* @__PURE__ */ oe(e))[t].apply(e, n);
  return ui(), Vt(), s;
}
const ga = /* @__PURE__ */ oi("__proto__,__v_isRef,__isVue"), Go = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(it)
);
function _a(e) {
  it(e) || (e = String(e));
  const t = /* @__PURE__ */ oe(this);
  return Se(t, "has", e), t.hasOwnProperty(e);
}
class Do {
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
      return s === (i ? o ? Ia : jo : o ? Uo : Fo).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const a = X(t);
    if (!i) {
      let l;
      if (a && (l = ma[n]))
        return l;
      if (n === "hasOwnProperty")
        return _a;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ce(t) ? t : s
    );
    if ((it(n) ? Go.has(n) : ga(n)) || (i || Se(t, "get", n), o))
      return r;
    if (/* @__PURE__ */ Ce(r)) {
      const l = a && ri(n) ? r : r.value;
      return i && me(l) ? /* @__PURE__ */ zs(l) : l;
    }
    return me(r) ? i ? /* @__PURE__ */ zs(r) : /* @__PURE__ */ Jt(r) : r;
  }
}
class $o extends Do {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let o = t[n];
    const a = X(t) && ri(n);
    if (!this._isShallow) {
      const m = /* @__PURE__ */ yt(o);
      if (!/* @__PURE__ */ Be(s) && !/* @__PURE__ */ yt(s) && (o = /* @__PURE__ */ oe(o), s = /* @__PURE__ */ oe(s)), !a && /* @__PURE__ */ Ce(o) && !/* @__PURE__ */ Ce(s))
        return m || (o.value = s), !0;
    }
    const r = a ? Number(n) < t.length : ue(t, n), l = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ce(t) ? t : i
    );
    return t === /* @__PURE__ */ oe(i) && l && (r ? st(s, o) && mt(t, "set", n, s) : mt(t, "add", n, s)), l;
  }
  deleteProperty(t, n) {
    const s = ue(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && mt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!it(n) || !Go.has(n)) && Se(t, "has", n), s;
  }
  ownKeys(t) {
    return Se(
      t,
      "iterate",
      X(t) ? "length" : Ut
    ), Reflect.ownKeys(t);
  }
}
class va extends Do {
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
const ya = /* @__PURE__ */ new $o(), ba = /* @__PURE__ */ new va(), xa = /* @__PURE__ */ new $o(!0);
const Ks = (e) => e, Ln = (e) => Reflect.getPrototypeOf(e);
function Ta(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, o = /* @__PURE__ */ oe(i), a = Yt(o), r = e === "entries" || e === Symbol.iterator && a, l = e === "keys" && a, m = i[e](...s), d = n ? Ks : t ? tn : Ye;
    return !t && Se(
      o,
      "iterate",
      l ? Hs : Ut
    ), Ze(
      // inheriting all iterator properties
      Object.create(m),
      {
        // iterator protocol
        next() {
          const { value: g, done: y } = m.next();
          return y ? { value: g, done: y } : {
            value: r ? [d(g[0]), d(g[1])] : d(g),
            done: y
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
function Ea(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, a = /* @__PURE__ */ oe(o), r = /* @__PURE__ */ oe(i);
      e || (st(i, r) && Se(a, "get", i), Se(a, "get", r));
      const { has: l } = Ln(a), m = t ? Ks : e ? tn : Ye;
      if (l.call(a, i))
        return m(o.get(i));
      if (l.call(a, r))
        return m(o.get(r));
      o !== a && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Se(/* @__PURE__ */ oe(i), "iterate", Ut), i.size;
    },
    has(i) {
      const o = this.__v_raw, a = /* @__PURE__ */ oe(o), r = /* @__PURE__ */ oe(i);
      return e || (st(i, r) && Se(a, "has", i), Se(a, "has", r)), i === r ? o.has(i) : o.has(i) || o.has(r);
    },
    forEach(i, o) {
      const a = this, r = a.__v_raw, l = /* @__PURE__ */ oe(r), m = t ? Ks : e ? tn : Ye;
      return !e && Se(l, "iterate", Ut), r.forEach((d, g) => i.call(o, m(d), m(g), a));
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
        const o = /* @__PURE__ */ oe(this), a = Ln(o), r = /* @__PURE__ */ oe(i), l = !t && !/* @__PURE__ */ Be(i) && !/* @__PURE__ */ yt(i) ? r : i;
        return a.has.call(o, l) || st(i, l) && a.has.call(o, i) || st(r, l) && a.has.call(o, r) || (o.add(l), mt(o, "add", l, l)), this;
      },
      set(i, o) {
        !t && !/* @__PURE__ */ Be(o) && !/* @__PURE__ */ yt(o) && (o = /* @__PURE__ */ oe(o));
        const a = /* @__PURE__ */ oe(this), { has: r, get: l } = Ln(a);
        let m = r.call(a, i);
        m || (i = /* @__PURE__ */ oe(i), m = r.call(a, i));
        const d = l.call(a, i);
        return a.set(i, o), m ? st(o, d) && mt(a, "set", i, o) : mt(a, "add", i, o), this;
      },
      delete(i) {
        const o = /* @__PURE__ */ oe(this), { has: a, get: r } = Ln(o);
        let l = a.call(o, i);
        l || (i = /* @__PURE__ */ oe(i), l = a.call(o, i)), r && r.call(o, i);
        const m = o.delete(i);
        return l && mt(o, "delete", i, void 0), m;
      },
      clear() {
        const i = /* @__PURE__ */ oe(this), o = i.size !== 0, a = i.clear();
        return o && mt(
          i,
          "clear",
          void 0,
          void 0
        ), a;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Ta(i, e, t);
  }), n;
}
function pi(e, t) {
  const n = Ea(e, t);
  return (s, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    ue(n, i) && i in s ? n : s,
    i,
    o
  );
}
const wa = {
  get: /* @__PURE__ */ pi(!1, !1)
}, Sa = {
  get: /* @__PURE__ */ pi(!1, !0)
}, Aa = {
  get: /* @__PURE__ */ pi(!0, !1)
};
const Fo = /* @__PURE__ */ new WeakMap(), Uo = /* @__PURE__ */ new WeakMap(), jo = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap();
function Ma(e) {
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
  return /* @__PURE__ */ yt(e) ? e : mi(
    e,
    !1,
    ya,
    wa,
    Fo
  );
}
// @__NO_SIDE_EFFECTS__
function Ca(e) {
  return mi(
    e,
    !1,
    xa,
    Sa,
    Uo
  );
}
// @__NO_SIDE_EFFECTS__
function zs(e) {
  return mi(
    e,
    !0,
    ba,
    Aa,
    jo
  );
}
function mi(e, t, n, s, i) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const a = Ma(ea(e));
  if (a === 0)
    return e;
  const r = new Proxy(
    e,
    a === 2 ? s : n
  );
  return i.set(e, r), r;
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
function hi(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function oe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ oe(t) : e;
}
function Pa(e) {
  return !ue(e, "__v_skip") && Object.isExtensible(e) && So(e, "__v_skip", !0), e;
}
const Ye = (e) => me(e) ? /* @__PURE__ */ Jt(e) : e, tn = (e) => me(e) ? /* @__PURE__ */ zs(e) : e;
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function lt(e) {
  return Ra(e, !1);
}
function Ra(e, t) {
  return /* @__PURE__ */ Ce(e) ? e : new Na(e, t);
}
class Na {
  constructor(t, n) {
    this.dep = new fi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ oe(t), this._value = n ? t : Ye(t), this.__v_isShallow = n;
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
const Va = {
  get: (e, t, n) => t === "__v_raw" ? e : ut(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Ce(i) && !/* @__PURE__ */ Ce(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Bo(e) {
  return /* @__PURE__ */ jt(e) ? e : new Proxy(e, Va);
}
class ka {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new fi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = En - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    fe !== this)
      return Ro(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ko(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function La(e, t, n = !1) {
  let s, i;
  return le(e) ? s = e : (s = e.get, i = e.set), new ka(s, i, n);
}
const Gn = {}, Yn = /* @__PURE__ */ new WeakMap();
let $t;
function Oa(e, t = !1, n = $t) {
  if (n) {
    let s = Yn.get(n);
    s || Yn.set(n, s = []), s.push(e);
  }
}
function Ga(e, t, n = pe) {
  const { immediate: s, deep: i, once: o, scheduler: a, augmentJob: r, call: l } = n, m = (S) => i ? S : /* @__PURE__ */ Be(S) || i === !1 || i === 0 ? ht(S, 1) : ht(S);
  let d, g, y, T, O = !1, C = !1;
  if (/* @__PURE__ */ Ce(e) ? (g = () => e.value, O = /* @__PURE__ */ Be(e)) : /* @__PURE__ */ jt(e) ? (g = () => m(e), O = !0) : X(e) ? (C = !0, O = e.some((S) => /* @__PURE__ */ jt(S) || /* @__PURE__ */ Be(S)), g = () => e.map((S) => {
    if (/* @__PURE__ */ Ce(S))
      return S.value;
    if (/* @__PURE__ */ jt(S))
      return m(S);
    if (le(S))
      return l ? l(S, 2) : S();
  })) : le(e) ? t ? g = l ? () => l(e, 2) : e : g = () => {
    if (y) {
      Nt();
      try {
        y();
      } finally {
        Vt();
      }
    }
    const S = $t;
    $t = d;
    try {
      return l ? l(e, 3, [T]) : e(T);
    } finally {
      $t = S;
    }
  } : g = Ft, t && i) {
    const S = g, K = i === !0 ? 1 / 0 : i;
    g = () => ht(S(), K);
  }
  const P = da(), H = () => {
    d.stop(), P && P.active && bo(P.effects, d);
  };
  if (o && t) {
    const S = t;
    t = (...K) => {
      const ne = S(...K);
      return H(), ne;
    };
  }
  let J = C ? new Array(e.length).fill(Gn) : Gn;
  const z = (S) => {
    if (!(!(d.flags & 1) || !d.dirty && !S))
      if (t) {
        const K = d.run();
        if (S || i || O || (C ? K.some((ne, Ne) => st(ne, J[Ne])) : st(K, J))) {
          y && y();
          const ne = $t;
          $t = d;
          try {
            const Ne = [
              K,
              // pass undefined as the old value when it's changed for the first time
              J === Gn ? void 0 : C && J[0] === Gn ? [] : J,
              T
            ];
            J = K, l ? l(t, 3, Ne) : (
              // @ts-expect-error
              t(...Ne)
            );
          } finally {
            $t = ne;
          }
        }
      } else
        d.run();
  };
  return r && r(z), d = new Co(g), d.scheduler = a ? () => a(z, !1) : z, T = (S) => Oa(S, !1, d), y = d.onStop = () => {
    const S = Yn.get(d);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const K of S) K();
      Yn.delete(d);
    }
  }, t ? s ? z(!0) : J = d.run() : a ? a(z.bind(null, !0), !0) : d.run(), H.pause = d.pause.bind(d), H.resume = d.resume.bind(d), H.stop = H, H;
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
  else if (Eo(e)) {
    for (const s in e)
      ht(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ht(e[s], t, n);
  }
  return e;
}
function Vn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ps(i, t, n);
  }
}
function ot(e, t, n, s) {
  if (le(e)) {
    const i = Vn(e, t, n, s);
    return i && xo(i) && i.catch((o) => {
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
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: a } = t && t.appContext.config || pe;
  if (t) {
    let r = t.parent;
    const l = t.proxy, m = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r; ) {
      const d = r.ec;
      if (d) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, l, m) === !1)
            return;
      }
      r = r.parent;
    }
    if (o) {
      Nt(), Vn(o, null, 10, [
        e,
        l,
        m
      ]), Vt();
      return;
    }
  }
  Da(e, n, i, s, a);
}
function Da(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Me = [];
let qe = -1;
const Zt = [];
let At = null, zt = 0;
const Ho = /* @__PURE__ */ Promise.resolve();
let Zn = null;
function Ko(e) {
  const t = Zn || Ho;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $a(e) {
  let t = qe + 1, n = Me.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Me[s], o = Sn(i);
    o < e || o === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function gi(e) {
  if (!(e.flags & 1)) {
    const t = Sn(e), n = Me[Me.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Sn(n) ? Me.push(e) : Me.splice($a(t), 0, e), e.flags |= 1, zo();
  }
}
function zo() {
  Zn || (Zn = Ho.then(Jo));
}
function Fa(e) {
  if (!X(e))
    At && e.id === -1 ? At.splice(zt + 1, 0, e) : e.flags & 1 || (Zt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Zt.push(e[t]);
  zo();
}
function Mi(e, t, n = qe + 1) {
  for (; n < Me.length; n++) {
    const s = Me[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Me.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Wo(e) {
  if (Zt.length) {
    const t = [...new Set(Zt)].sort(
      (n, s) => Sn(n) - Sn(s)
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
const Sn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Jo(e) {
  try {
    for (qe = 0; qe < Me.length; qe++) {
      const t = Me[qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Vn(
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
    qe = -1, Me.length = 0, Wo(), Zn = null, (Me.length || Zt.length) && Jo();
  }
}
let je = null, Xo = null;
function Qn(e) {
  const t = je;
  return je = e, Xo = e && e.type.__scopeId || null, t;
}
function Ua(e, t = je, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Li(-1);
    const o = Qn(t), a = Bt.length;
    let r;
    try {
      r = e(...i);
    } finally {
      for (let l = Bt.length; l > a; l--) fr();
      Qn(o), s._d && Li(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function $(e, t) {
  if (je === null)
    return e;
  const n = _s(je), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, a, r, l = pe] = t[i];
    o && (le(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ht(a), s.push({
      dir: o,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: r,
      modifiers: l
    }));
  }
  return e;
}
function Gt(e, t, n, s) {
  const i = e.dirs, o = t && t.dirs;
  for (let a = 0; a < i.length; a++) {
    const r = i[a];
    o && (r.oldValue = o[a].value);
    let l = r.dir[s];
    l && (Nt(), ot(l, n, 8, [
      e.el,
      r,
      e,
      t
    ]), Vt());
  }
}
function ja(e, t, n = !1) {
  const s = Cl();
  if (s || Qt) {
    let i = Qt ? Qt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(s && s.proxy) : t;
  }
}
const Ba = /* @__PURE__ */ Symbol.for("v-scx"), Ha = () => ja(Ba);
function Ka(e, t, n) {
  return za(e, t, n);
}
function za(e, t, n = pe) {
  const { immediate: s, deep: i, flush: o, once: a } = n, r = Ze({}, n), l = t && s || !t && o !== "post";
  let m;
  if (Mn) {
    if (o === "sync") {
      const T = Ha();
      m = T.__watcherHandles || (T.__watcherHandles = []);
    } else if (!l) {
      const T = () => {
      };
      return T.stop = Ft, T.resume = Ft, T.pause = Ft, T;
    }
  }
  const d = kt;
  r.call = (T, O, C) => ot(T, d, O, C);
  let g = !1;
  o === "post" ? r.scheduler = (T) => {
    Pe(T, d && d.suspense);
  } : o !== "sync" && (g = !0, r.scheduler = (T, O) => {
    O ? T() : gi(T);
  }), r.augmentJob = (T) => {
    t && (T.flags |= 4), g && (T.flags |= 2, d && (T.id = d.uid, T.i = d));
  };
  const y = Ga(e, t, r);
  return Mn && (m ? m.push(y) : l && y()), y;
}
const Wa = /* @__PURE__ */ Symbol("_vte"), ms = (e) => e.__isTeleport, As = /* @__PURE__ */ Symbol("_leaveCb");
function Ja(e) {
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
function Yo(e) {
  if (!Zo(e))
    return ms(e.type) && e.children ? Ja(e.children) : e;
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
function _i(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    _i(
      ms(n.type) && Yo(n) || n,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Xa(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ze({ name: e.name }, t, { setup: e })
  ) : e;
}
function Ya(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ci(e, t) {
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
  const o = s.shapeFlag & 4 ? _s(s.component) : s.el, a = i ? null : o, { i: r, r: l } = e, m = t && t.r, d = r.refs === pe ? r.refs = {} : r.refs, g = r.setupState, y = /* @__PURE__ */ oe(g), T = g === pe ? yo : (C) => Ci(d, C) ? !1 : ue(y, C), O = (C, P) => !(P && Ci(d, P));
  if (m != null && m !== l) {
    if (Pi(t), be(m))
      d[m] = null, T(m) && (g[m] = null);
    else if (/* @__PURE__ */ Ce(m)) {
      const C = t;
      O(m, C.k) && (m.value = null), C.k && (d[C.k] = null);
    }
  }
  if (le(l))
    Vn(l, r, 12, [a, d]);
  else {
    const C = be(l), P = /* @__PURE__ */ Ce(l);
    if (C || P) {
      const H = () => {
        if (e.f) {
          const J = C ? T(l) ? g[l] : d[l] : O() || !e.k ? l.value : d[e.k];
          if (i)
            X(J) && bo(J, o);
          else if (X(J))
            J.includes(o) || J.push(o);
          else if (C)
            d[l] = [o], T(l) && (g[l] = d[l]);
          else {
            const z = [o];
            O(l, e.k) && (l.value = z), e.k && (d[e.k] = z);
          }
        } else C ? (d[l] = a, T(l) && (g[l] = a)) : P && (O(l, e.k) && (l.value = a), e.k && (d[e.k] = a));
      };
      if (a) {
        const J = () => {
          H(), qn.delete(e);
        };
        J.id = -1, qn.set(e, J), Pe(J, n);
      } else
        Pi(e), H();
    }
  }
}
function Pi(e) {
  const t = qn.get(e);
  t && (t.flags |= 8, qn.delete(e));
}
ds().requestIdleCallback;
ds().cancelIdleCallback;
const bn = (e) => !!e.type.__asyncLoader, Zo = (e) => e.type.__isKeepAlive;
function Za(e, t, n = kt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...a) => {
      Nt();
      const r = bi(n), l = ot(t, n, e, a);
      return r(), Vt(), l;
    });
    return s ? i.unshift(o) : i.push(o), o;
  }
}
const Qo = (e) => (t, n = kt) => {
  (!Mn || e === "sp") && Za(e, (...s) => t(...s), n);
}, Qa = Qo("m"), qa = Qo("um"), el = /* @__PURE__ */ Symbol.for("v-ndc");
function he(e, t, n, s) {
  let i;
  const o = n, a = X(e);
  if (a || be(e)) {
    const r = a && /* @__PURE__ */ jt(e);
    let l = !1, m = !1;
    r && (l = !/* @__PURE__ */ Be(e), m = /* @__PURE__ */ yt(e), e = fs(e)), i = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      i[d] = t(
        l ? m ? tn(Ye(e[d])) : Ye(e[d]) : e[d],
        d,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let r = 0; r < e; r++)
      i[r] = t(r + 1, r, void 0, o);
  } else if (me(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (r, l) => t(r, l, void 0, o)
      );
    else {
      const r = Object.keys(e);
      i = new Array(r.length);
      for (let l = 0, m = r.length; l < m; l++) {
        const d = r[l];
        i[l] = t(e[d], d, l, o);
      }
    }
  else
    i = [];
  return i;
}
const Ws = (e) => e ? gr(e) ? _s(e) : Ws(e.parent) : null, xn = (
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
      gi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ko.bind(e.proxy)),
    $watch: (e) => Ft
  })
), Is = (e, t) => e !== pe && !e.__isScriptSetup && ue(e, t), tl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: o, accessCache: a, type: r, appContext: l } = e;
    if (t[0] !== "$") {
      const y = a[t];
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
        if (Is(s, t))
          return a[t] = 1, s[t];
        if (ue(o, t))
          return a[t] = 3, o[t];
        if (n !== pe && ue(n, t))
          return a[t] = 4, n[t];
        a[t] = 0;
      }
    }
    const m = xn[t];
    let d, g;
    if (m)
      return t === "$attrs" && Se(e.attrs, "get", ""), m(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== pe && ue(n, t))
      return a[t] = 4, n[t];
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
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: o, type: a }
  }, r) {
    let l;
    return !!(n[r] || Is(t, r) || ue(o, r) || ue(s, r) || ue(xn, r) || ue(i.config.globalProperties, r) || (l = a.__cssModules) && l[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ue(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function qo() {
  return {
    app: null,
    config: {
      isNativeTag: yo,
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
let nl = 0;
function sl(e, t) {
  return function(s, i = null) {
    le(s) || (s = Ze({}, s)), i != null && !me(i) && (i = null);
    const o = qo(), a = /* @__PURE__ */ new WeakSet(), r = [];
    let l = !1;
    const m = o.app = {
      _uid: nl++,
      _component: s,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: Ll,
      get config() {
        return o.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return a.has(d) || (d && le(d.install) ? (a.add(d), d.install(m, ...g)) : le(d) && (a.add(d), d(m, ...g))), m;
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
      mount(d, g, y) {
        if (!l) {
          const T = m._ceVNode || _t(s, i);
          return T.appContext = o, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(T, d, y), l = !0, m._container = d, d.__vue_app__ = m, _s(T.component);
        }
      },
      onUnmount(d) {
        r.push(d);
      },
      unmount() {
        l && (ot(
          r,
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
const il = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Je(t)}Modifiers`] || e[`${Ht(t)}Modifiers`];
function ol(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || pe;
  let i = n;
  const o = t.startsWith("update:"), a = o && il(s, t.slice(7));
  a && (a.trim && (i = n.map((d) => be(d) ? d.trim() : d)), a.number && (i = n.map(us)));
  let r, l = s[r = xs(t)] || // also try camelCase event handler (#2249)
  s[r = xs(Je(t))];
  !l && o && (l = s[r = xs(Ht(t))]), l && ot(
    l,
    e,
    6,
    i
  );
  const m = s[r + "Once"];
  if (m) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, ot(
      m,
      e,
      6,
      i
    );
  }
}
function rl(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let a = {};
  return o ? (X(o) ? o.forEach((r) => a[r] = null) : Ze(a, o), me(e) && s.set(e, a), a) : (me(e) && s.set(e, null), null);
}
function hs(e, t) {
  return !e || !as(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ue(e, t[0].toLowerCase() + t.slice(1)) || ue(e, Ht(t)) || ue(e, t));
}
function Ri(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [o],
    slots: a,
    attrs: r,
    emit: l,
    render: m,
    renderCache: d,
    props: g,
    data: y,
    setupState: T,
    ctx: O,
    inheritAttrs: C
  } = e, P = Qn(e);
  let H, J;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, K = S;
      H = nt(
        m.call(
          K,
          S,
          d,
          g,
          T,
          y,
          O
        )
      ), J = r;
    } else {
      const S = t;
      H = nt(
        S.length > 1 ? S(
          g,
          { attrs: r, slots: a, emit: l }
        ) : S(
          g,
          null
        )
      ), J = t.props ? r : al(r);
    }
  } catch (S) {
    Bt.length = 0, ps(S, e, 1), H = _t(bt);
  }
  let z = H;
  if (J && C !== !1) {
    const S = Object.keys(J), { shapeFlag: K } = z;
    S.length && K & 7 && (o && S.some(ls) && (J = ll(
      J,
      o
    )), z = nn(z, J, !1, !0));
  }
  if (n.dirs && (z = nn(z, null, !1, !0), z.dirs = z.dirs ? z.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const S = ms(z.type) && Yo(z) || z;
    _i(S, n.transition);
  }
  return H = z, Qn(P), H;
}
const al = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || as(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ll = (e, t) => {
  const n = {};
  for (const s in e)
    (!ls(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function cl(e, t, n) {
  const { props: s, children: i, component: o } = e, { props: a, children: r, patchFlag: l } = t, m = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? Ni(s, a, m) : !!a;
    if (l & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const y = d[g];
        if (er(a, s, y) && !hs(m, y))
          return !0;
      }
    }
  } else
    return (i || r) && (!r || !r.$stable) ? !0 : s === a ? !1 : s ? a ? Ni(s, a, m) : !0 : !!a;
  return !1;
}
function Ni(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const o = s[i];
    if (er(t, e, o) && !hs(n, o))
      return !0;
  }
  return !1;
}
function er(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && me(s) && me(i) ? !Rt(s, i) : s !== i;
}
function ul({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const tr = {}, nr = () => Object.create(tr), sr = (e) => Object.getPrototypeOf(e) === tr;
function dl(e, t, n, s = !1) {
  const i = {}, o = nr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ir(e, t, i, o);
  for (const a in e.propsOptions[0])
    a in i || (i[a] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Ca(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function fl(e, t, n, s) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: a }
  } = e, r = /* @__PURE__ */ oe(i), [l] = e.propsOptions;
  let m = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let y = d[g];
        if (hs(e.emitsOptions, y))
          continue;
        const T = t[y];
        if (l)
          if (ue(o, y))
            T !== o[y] && (o[y] = T, m = !0);
          else {
            const O = Je(y);
            i[O] = Js(
              l,
              r,
              O,
              T,
              e,
              !1
            );
          }
        else
          T !== o[y] && (o[y] = T, m = !0);
      }
    }
  } else {
    ir(e, t, i, o) && (m = !0);
    let d;
    for (const g in r)
      (!t || // for camelCase
      !ue(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Ht(g)) === g || !ue(t, d))) && (l ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[d] !== void 0) && (i[g] = Js(
        l,
        r,
        g,
        void 0,
        e,
        !0
      )) : delete i[g]);
    if (o !== r)
      for (const g in o)
        (!t || !ue(t, g)) && (delete o[g], m = !0);
  }
  m && mt(e.attrs, "set", "");
}
function ir(e, t, n, s) {
  const [i, o] = e.propsOptions;
  let a = !1, r;
  if (t)
    for (let l in t) {
      if (gn(l))
        continue;
      const m = t[l];
      let d;
      i && ue(i, d = Je(l)) ? !o || !o.includes(d) ? n[d] = m : (r || (r = {}))[d] = m : hs(e.emitsOptions, l) || (!(l in s) || m !== s[l]) && (s[l] = m, a = !0);
    }
  if (o) {
    const l = /* @__PURE__ */ oe(n), m = r || pe;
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
  return a;
}
function Js(e, t, n, s, i, o) {
  const a = e[n];
  if (a != null) {
    const r = ue(a, "default");
    if (r && s === void 0) {
      const l = a.default;
      if (a.type !== Function && !a.skipFactory && le(l)) {
        const { propsDefaults: m } = i;
        if (n in m)
          s = m[n];
        else {
          const d = bi(i);
          s = m[n] = l.call(
            null,
            t
          ), d();
        }
      } else
        s = l;
      i.ce && i.ce._setProp(n, s);
    }
    a[
      0
      /* shouldCast */
    ] && (o && !r ? s = !1 : a[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ht(n)) && (s = !0));
  }
  return s;
}
function pl(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const o = e.props, a = {}, r = [];
  if (!o)
    return me(e) && s.set(e, Xt), Xt;
  if (X(o))
    for (let m = 0; m < o.length; m++) {
      const d = Je(o[m]);
      Vi(d) && (a[d] = pe);
    }
  else if (o)
    for (const m in o) {
      const d = Je(m);
      if (Vi(d)) {
        const g = o[m], y = a[d] = X(g) || le(g) ? { type: g } : Ze({}, g), T = y.type;
        let O = !1, C = !0;
        if (X(T))
          for (let P = 0; P < T.length; ++P) {
            const H = T[P], J = le(H) && H.name;
            if (J === "Boolean") {
              O = !0;
              break;
            } else J === "String" && (C = !1);
          }
        else
          O = le(T) && T.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = O, y[
          1
          /* shouldCastTrue */
        ] = C, (O || ue(y, "default")) && r.push(d);
      }
    }
  const l = [a, r];
  return me(e) && s.set(e, l), l;
}
function Vi(e) {
  return e[0] !== "$" && !gn(e);
}
const vi = (e) => e === "_" || e === "_ctx" || e === "$stable", yi = (e) => X(e) ? e.map(nt) : [nt(e)], ml = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ua((...i) => yi(t(...i)), n);
  return s._c = !1, s;
}, or = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (vi(i)) continue;
    const o = e[i];
    if (le(o))
      t[i] = ml(i, o, s);
    else if (o != null) {
      const a = yi(o);
      t[i] = () => a;
    }
  }
}, rr = (e, t) => {
  const n = yi(t);
  e.slots.default = () => n;
}, ar = (e, t, n) => {
  for (const s in t)
    (n || !vi(s)) && (e[s] = t[s]);
}, hl = (e, t, n) => {
  const s = e.slots = nr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (ar(s, t, n), n && So(s, "_", i, !0)) : or(t, s);
  } else t && rr(e, t);
}, gl = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let o = !0, a = pe;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? o = !1 : ar(i, t, n) : (o = !t.$stable, or(t, i)), a = t;
  } else t && (rr(e, t), a = { default: 1 });
  if (o)
    for (const r in i)
      !vi(r) && a[r] == null && delete i[r];
}, Pe = xl;
function _l(e) {
  return vl(e);
}
function vl(e, t) {
  const n = ds();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: o,
    createElement: a,
    createText: r,
    createComment: l,
    setText: m,
    setElementText: d,
    parentNode: g,
    nextSibling: y,
    setScopeId: T = Ft,
    insertStaticContent: O
  } = e, C = (p, h, _, w = null, E = null, b = null, M = void 0, I = null, A = !!h.dynamicChildren) => {
    if (p === h)
      return;
    p && !un(p, h) && (w = ze(p), xe(p, E, b, !0), p = null), h.patchFlag === -2 && (A = !1, h.dynamicChildren = null);
    const { type: x, ref: G, shapeFlag: R } = h;
    switch (x) {
      case gs:
        P(p, h, _, w);
        break;
      case bt:
        H(p, h, _, w);
        break;
      case Cs:
        p == null && J(h, _, w, M);
        break;
      case W:
        F(
          p,
          h,
          _,
          w,
          E,
          b,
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
          w,
          E,
          b,
          M,
          I,
          A
        ) : R & 6 ? B(
          p,
          h,
          _,
          w,
          E,
          b,
          M,
          I,
          A
        ) : (R & 64 || R & 128) && x.process(
          p,
          h,
          _,
          w,
          E,
          b,
          M,
          I,
          A,
          St
        );
    }
    G != null && E ? yn(G, p && p.ref, b, h || p, !h) : G == null && p && p.ref != null && yn(p.ref, null, b, p, !0);
  }, P = (p, h, _, w) => {
    if (p == null)
      s(
        h.el = r(h.children),
        _,
        w
      );
    else {
      const E = h.el = p.el;
      h.children !== p.children && m(E, h.children);
    }
  }, H = (p, h, _, w) => {
    p == null ? s(
      h.el = l(h.children || ""),
      _,
      w
    ) : h.el = p.el;
  }, J = (p, h, _, w) => {
    [p.el, p.anchor] = O(
      p.children,
      h,
      _,
      w,
      p.el,
      p.anchor
    );
  }, z = ({ el: p, anchor: h }, _, w) => {
    let E;
    for (; p && p !== h; )
      E = y(p), s(p, _, w), p = E;
    s(h, _, w);
  }, S = ({ el: p, anchor: h }) => {
    let _;
    for (; p && p !== h; )
      _ = y(p), i(p), p = _;
    i(h);
  }, K = (p, h, _, w, E, b, M, I, A) => {
    if (h.type === "svg" ? M = "svg" : h.type === "math" && (M = "mathml"), p == null)
      ne(
        h,
        _,
        w,
        E,
        b,
        M,
        I,
        A
      );
    else {
      const x = p.el && p.el._isVueCE ? p.el : null;
      try {
        x && x._beginPatch(), He(
          p,
          h,
          E,
          b,
          M,
          I,
          A
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, ne = (p, h, _, w, E, b, M, I) => {
    let A, x;
    const { props: G, shapeFlag: R, transition: D, dirs: j } = p;
    if (A = p.el = a(
      p.type,
      b,
      G && G.is,
      G
    ), R & 8 ? d(A, p.children) : R & 16 && Ie(
      p.children,
      A,
      null,
      w,
      E,
      Ms(p, b),
      M,
      I
    ), j && Gt(p, null, w, "created"), Ne(A, p, p.scopeId, M, w), G) {
      for (const ee in G)
        ee !== "value" && !gn(ee) && o(A, ee, null, G[ee], b, w);
      "value" in G && o(A, "value", null, G.value, b), (x = G.onVnodeBeforeMount) && Qe(x, w, p);
    }
    j && Gt(p, null, w, "beforeMount");
    const Y = yl(E, D);
    Y && D.beforeEnter(A), s(A, h, _), ((x = G && G.onVnodeMounted) || Y || j) && Pe(() => {
      x && Qe(x, w, p), Y && D.enter(A), j && Gt(p, null, w, "mounted");
    }, E);
  }, Ne = (p, h, _, w, E) => {
    if (_ && T(p, _), w)
      for (let b = 0; b < w.length; b++)
        T(p, w[b]);
    if (E) {
      let b = E.subTree;
      if (h === b || dr(b.type) && (b.ssContent === h || b.ssFallback === h)) {
        const M = E.vnode;
        Ne(
          p,
          M,
          M.scopeId,
          M.slotScopeIds,
          E.parent
        );
      }
    }
  }, Ie = (p, h, _, w, E, b, M, I, A = 0) => {
    for (let x = A; x < p.length; x++) {
      const G = p[x] = I ? pt(p[x]) : nt(p[x]);
      C(
        null,
        G,
        h,
        _,
        w,
        E,
        b,
        M,
        I
      );
    }
  }, He = (p, h, _, w, E, b, M) => {
    const I = h.el = p.el;
    let { patchFlag: A, dynamicChildren: x, dirs: G } = h;
    A |= p.patchFlag & 16;
    const R = p.props || pe, D = h.props || pe;
    let j;
    if (_ && Dt(_, !1), (j = D.onVnodeBeforeUpdate) && Qe(j, _, h, p), G && Gt(h, p, _, "beforeUpdate"), _ && Dt(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    x && (!p.dynamicChildren || p.dynamicChildren.length !== x.length) && (A = 0, M = !1, x = null), (R.innerHTML && D.innerHTML == null || R.textContent && D.textContent == null) && d(I, ""), x ? Et(
      p.dynamicChildren,
      x,
      I,
      _,
      w,
      Ms(h, E),
      b
    ) : M || Oe(
      p,
      h,
      I,
      null,
      _,
      w,
      Ms(h, E),
      b,
      !1
    ), A > 0) {
      if (A & 16)
        wt(I, R, D, _, E);
      else if (A & 2 && R.class !== D.class && o(I, "class", null, D.class, E), A & 4 && o(I, "style", R.style, D.style, E), A & 8) {
        const Y = h.dynamicProps;
        for (let ee = 0; ee < Y.length; ee++) {
          const ie = Y[ee], _e = R[ie], Te = D[ie];
          (Te !== _e || ie === "value") && o(I, ie, _e, Te, E, _);
        }
      }
      A & 1 && p.children !== h.children && d(I, h.children);
    } else !M && x == null && wt(I, R, D, _, E);
    ((j = D.onVnodeUpdated) || G) && Pe(() => {
      j && Qe(j, _, h, p), G && Gt(h, p, _, "updated");
    }, w);
  }, Et = (p, h, _, w, E, b, M) => {
    for (let I = 0; I < h.length; I++) {
      const A = p[I], x = h[I], G = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        A.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (A.type === W || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !un(A, x) || // - In the case of a component, it could contain anything.
        A.shapeFlag & 198) ? g(A.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      C(
        A,
        x,
        G,
        null,
        w,
        E,
        b,
        M,
        !0
      );
    }
  }, wt = (p, h, _, w, E) => {
    if (h !== _) {
      if (h !== pe)
        for (const b in h)
          !gn(b) && !(b in _) && o(
            p,
            b,
            h[b],
            null,
            E,
            w
          );
      for (const b in _) {
        if (gn(b)) continue;
        const M = _[b], I = h[b];
        M !== I && b !== "value" && o(p, b, I, M, E, w);
      }
      "value" in _ && o(p, "value", h.value, _.value, E);
    }
  }, F = (p, h, _, w, E, b, M, I, A) => {
    const x = h.el = p ? p.el : r(""), G = h.anchor = p ? p.anchor : r("");
    let { patchFlag: R, dynamicChildren: D, slotScopeIds: j } = h;
    j && (I = I ? I.concat(j) : j), p == null ? (s(x, _, w), s(G, _, w), Ie(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      _,
      G,
      E,
      b,
      M,
      I,
      A
    )) : R > 0 && R & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    p.dynamicChildren && p.dynamicChildren.length === D.length ? (Et(
      p.dynamicChildren,
      D,
      _,
      E,
      b,
      M,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || E && h === E.subTree) && lr(
      p,
      h,
      !0
      /* shallow */
    )) : Oe(
      p,
      h,
      _,
      G,
      E,
      b,
      M,
      I,
      A
    );
  }, B = (p, h, _, w, E, b, M, I, A) => {
    h.slotScopeIds = I, p == null ? h.shapeFlag & 512 ? E.ctx.activate(
      h,
      _,
      w,
      M,
      A
    ) : Z(
      h,
      _,
      w,
      E,
      b,
      M,
      A
    ) : se(p, h, A);
  }, Z = (p, h, _, w, E, b, M) => {
    const I = p.component = Ml(
      p,
      w,
      E
    );
    if (Zo(p) && (I.ctx.renderer = St), Pl(I, !1, M), I.asyncDep) {
      if (E && E.registerDep(I, de, M), !p.el) {
        const A = I.subTree = _t(bt);
        H(null, A, h, _), p.placeholder = A.el;
      }
    } else
      de(
        I,
        p,
        h,
        _,
        E,
        b,
        M
      );
  }, se = (p, h, _) => {
    const w = h.component = p.component;
    if (cl(p, h, _))
      if (w.asyncDep && !w.asyncResolved) {
        Ke(w, h, _);
        return;
      } else
        w.next = h, w.update();
    else
      h.el = p.el, w.vnode = h;
  }, de = (p, h, _, w, E, b, M) => {
    const I = () => {
      if (p.isMounted) {
        let { next: R, bu: D, u: j, parent: Y, vnode: ee } = p;
        {
          const Fe = cr(p);
          if (Fe) {
            R && (R.el = ee.el, Ke(p, R, M)), Fe.asyncDep.then(() => {
              Pe(() => {
                p.isUnmounted || x();
              }, E);
            });
            return;
          }
        }
        let ie = R, _e;
        Dt(p, !1), R ? (R.el = ee.el, Ke(p, R, M)) : R = ee, D && Wn(D), (_e = R.props && R.props.onVnodeBeforeUpdate) && Qe(_e, Y, R, ee), Dt(p, !0);
        const Te = Ri(p), $e = p.subTree;
        p.subTree = Te, C(
          $e,
          Te,
          // parent may have changed if it's in a teleport
          g($e.el),
          // anchor may have changed if it's in a fragment
          ze($e),
          p,
          E,
          b
        ), R.el = Te.el, ie === null && ul(p, Te.el), j && Pe(j, E), (_e = R.props && R.props.onVnodeUpdated) && Pe(
          () => Qe(_e, Y, R, ee),
          E
        );
      } else {
        let R;
        const { el: D, props: j } = h, { bm: Y, m: ee, parent: ie, root: _e, type: Te } = p, $e = bn(h);
        Dt(p, !1), Y && Wn(Y), !$e && (R = j && j.onVnodeBeforeMount) && Qe(R, ie, h), Dt(p, !0);
        {
          _e.ce && _e.ce._hasShadowRoot() && _e.ce._injectChildStyle(
            Te,
            p.parent ? p.parent.type : void 0
          );
          const Fe = p.subTree = Ri(p);
          C(
            null,
            Fe,
            _,
            w,
            p,
            E,
            b
          ), h.el = Fe.el;
        }
        if (ee && Pe(ee, E), !$e && (R = j && j.onVnodeMounted)) {
          const Fe = h;
          Pe(
            () => Qe(R, ie, Fe),
            E
          );
        }
        (h.shapeFlag & 256 || ie && bn(ie.vnode) && ie.vnode.shapeFlag & 256) && p.a && Pe(p.a, E), p.isMounted = !0, h = _ = w = null;
      }
    };
    p.scope.on();
    const A = p.effect = new Co(I);
    p.scope.off();
    const x = p.update = A.run.bind(A), G = p.job = A.runIfDirty.bind(A);
    G.i = p, G.id = p.uid, A.scheduler = () => gi(G), Dt(p, !0), x();
  }, Ke = (p, h, _) => {
    h.component = p;
    const w = p.vnode.props;
    p.vnode = h, p.next = null, fl(p, h.props, w, _), gl(p, h.children, _), Nt(), Mi(p), Vt();
  }, Oe = (p, h, _, w, E, b, M, I, A = !1) => {
    const x = p && p.children, G = p ? p.shapeFlag : 0, R = h.children, { patchFlag: D, shapeFlag: j } = h;
    if (D > 0) {
      if (D & 128) {
        Ee(
          x,
          R,
          _,
          w,
          E,
          b,
          M,
          I,
          A
        );
        return;
      } else if (D & 256) {
        ye(
          x,
          R,
          _,
          w,
          E,
          b,
          M,
          I,
          A
        );
        return;
      }
    }
    j & 8 ? (G & 16 && ce(x, E, b), R !== x && d(_, R)) : G & 16 ? j & 16 ? Ee(
      x,
      R,
      _,
      w,
      E,
      b,
      M,
      I,
      A
    ) : ce(x, E, b, !0) : (G & 8 && d(_, ""), j & 16 && Ie(
      R,
      _,
      w,
      E,
      b,
      M,
      I,
      A
    ));
  }, ye = (p, h, _, w, E, b, M, I, A) => {
    p = p || Xt, h = h || Xt;
    const x = p.length, G = h.length, R = Math.min(x, G);
    let D;
    for (D = 0; D < R; D++) {
      const j = h[D] = A ? pt(h[D]) : nt(h[D]);
      C(
        p[D],
        j,
        _,
        null,
        E,
        b,
        M,
        I,
        A
      );
    }
    x > G ? ce(
      p,
      E,
      b,
      !0,
      !1,
      R
    ) : Ie(
      h,
      _,
      w,
      E,
      b,
      M,
      I,
      A,
      R
    );
  }, Ee = (p, h, _, w, E, b, M, I, A) => {
    let x = 0;
    const G = h.length;
    let R = p.length - 1, D = G - 1;
    for (; x <= R && x <= D; ) {
      const j = p[x], Y = h[x] = A ? pt(h[x]) : nt(h[x]);
      if (un(j, Y))
        C(
          j,
          Y,
          _,
          null,
          E,
          b,
          M,
          I,
          A
        );
      else
        break;
      x++;
    }
    for (; x <= R && x <= D; ) {
      const j = p[R], Y = h[D] = A ? pt(h[D]) : nt(h[D]);
      if (un(j, Y))
        C(
          j,
          Y,
          _,
          null,
          E,
          b,
          M,
          I,
          A
        );
      else
        break;
      R--, D--;
    }
    if (x > R) {
      if (x <= D) {
        const j = D + 1, Y = j < G ? h[j].el : w;
        for (; x <= D; )
          C(
            null,
            h[x] = A ? pt(h[x]) : nt(h[x]),
            _,
            Y,
            E,
            b,
            M,
            I,
            A
          ), x++;
      }
    } else if (x > D)
      for (; x <= R; )
        xe(p[x], E, b, !0), x++;
    else {
      const j = x, Y = x, ee = /* @__PURE__ */ new Map();
      for (x = Y; x <= D; x++) {
        const c = h[x] = A ? pt(h[x]) : nt(h[x]);
        c.key != null && ee.set(c.key, x);
      }
      let ie, _e = 0;
      const Te = D - Y + 1;
      let $e = !1, Fe = 0;
      const Ot = new Array(Te);
      for (x = 0; x < Te; x++) Ot[x] = 0;
      for (x = j; x <= R; x++) {
        const c = p[x];
        if (_e >= Te) {
          xe(c, E, b, !0);
          continue;
        }
        let f;
        if (c.key != null)
          f = ee.get(c.key);
        else
          for (ie = Y; ie <= D; ie++)
            if (Ot[ie - Y] === 0 && un(c, h[ie])) {
              f = ie;
              break;
            }
        f === void 0 ? xe(c, E, b, !0) : (Ot[f - Y] = x + 1, f >= Fe ? Fe = f : $e = !0, C(
          c,
          h[f],
          _,
          null,
          E,
          b,
          M,
          I,
          A
        ), _e++);
      }
      const v = $e ? bl(Ot) : Xt;
      for (ie = v.length - 1, x = Te - 1; x >= 0; x--) {
        const c = Y + x, f = h[c], Q = h[c + 1], L = c + 1 < G ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Q.el || ur(Q)
        ) : w;
        Ot[x] === 0 ? C(
          null,
          f,
          _,
          L,
          E,
          b,
          M,
          I,
          A
        ) : $e && (ie < 0 || x !== v[ie] ? Ge(f, _, L, 2) : ie--);
      }
    }
  }, Ge = (p, h, _, w, E = null) => {
    const { el: b, type: M, transition: I, children: A, shapeFlag: x } = p;
    if (x & 6) {
      Ge(p.component.subTree, h, _, w);
      return;
    }
    if (x & 128) {
      p.suspense.move(h, _, w);
      return;
    }
    if (x & 64) {
      M.move(p, h, _, St);
      return;
    }
    if (M === W) {
      s(b, h, _);
      for (let R = 0; R < A.length; R++)
        Ge(A[R], h, _, w);
      s(p.anchor, h, _);
      return;
    }
    if (M === Cs) {
      z(p, h, _);
      return;
    }
    if (w !== 2 && x & 1 && I)
      if (w === 0)
        I.persisted && !b[As] ? s(b, h, _) : (I.beforeEnter(b), s(b, h, _), Pe(() => I.enter(b), E));
      else {
        const { leave: R, delayLeave: D, afterLeave: j } = I, Y = () => {
          p.ctx.isUnmounted ? i(b) : s(b, h, _);
        }, ee = () => {
          const ie = b._isLeaving || !!b[As];
          b._isLeaving && b[As](
            !0
            /* cancelled */
          ), I.persisted && !ie ? Y() : R(b, () => {
            Y(), j && j();
          });
        };
        D ? D(b, Y, ee) : ee();
      }
    else
      s(b, h, _);
  }, xe = (p, h, _, w = !1, E = !1) => {
    const {
      type: b,
      props: M,
      ref: I,
      children: A,
      dynamicChildren: x,
      shapeFlag: G,
      patchFlag: R,
      dirs: D,
      cacheIndex: j,
      memo: Y
    } = p;
    if (R === -2 && (E = !1), I != null && (Nt(), yn(I, null, _, p, !0), Vt()), j != null && (h.renderCache[j] = void 0), G & 256) {
      h.ctx.deactivate(p);
      return;
    }
    const ee = G & 1 && D, ie = !bn(p);
    let _e;
    if (ie && (_e = M && M.onVnodeBeforeUnmount) && Qe(_e, h, p), G & 6)
      ae(p.component, _, w);
    else {
      if (G & 128) {
        p.suspense.unmount(_, w);
        return;
      }
      ee && Gt(p, null, h, "beforeUnmount"), G & 64 ? p.type.remove(
        p,
        h,
        _,
        St,
        w
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== W || R > 0 && R & 64) ? ce(
        x,
        h,
        _,
        !1,
        !0
      ) : (b === W && R & 384 || !E && G & 16) && ce(A, h, _), w && q(p);
    }
    const Te = Y != null && j == null;
    (ie && (_e = M && M.onVnodeUnmounted) || ee || Te) && Pe(() => {
      _e && Qe(_e, h, p), ee && Gt(p, null, h, "unmounted"), Te && (p.el = null);
    }, _);
  }, q = (p) => {
    const { type: h, el: _, anchor: w, transition: E } = p;
    if (h === W) {
      De(_, w);
      return;
    }
    if (h === Cs) {
      S(p);
      return;
    }
    const b = () => {
      i(_), E && !E.persisted && E.afterLeave && E.afterLeave();
    };
    if (p.shapeFlag & 1 && E && !E.persisted) {
      const { leave: M, delayLeave: I } = E, A = () => M(_, b);
      I ? I(p.el, b, A) : A();
    } else
      b();
  }, De = (p, h) => {
    let _;
    for (; p !== h; )
      _ = y(p), i(p), p = _;
    i(h);
  }, ae = (p, h, _) => {
    const { bum: w, scope: E, job: b, subTree: M, um: I, m: A, a: x } = p;
    ki(A), ki(x), w && Wn(w), E.stop(), b && (b.flags |= 8, xe(M, p, h, _)), I && Pe(I, h), Pe(() => {
      p.isUnmounted = !0;
    }, h);
  }, ce = (p, h, _, w = !1, E = !1, b = 0) => {
    for (let M = b; M < p.length; M++)
      xe(p[M], h, _, w, E);
  }, ze = (p) => {
    if (p.shapeFlag & 6)
      return ze(p.component.subTree);
    if (p.shapeFlag & 128)
      return p.suspense.next();
    const h = y(p.anchor || p.el), _ = h && h[Wa];
    return _ ? y(_) : h;
  };
  let rt = !1;
  const ln = (p, h, _) => {
    let w;
    p == null ? h._vnode && (xe(h._vnode, null, null, !0), w = h._vnode.component) : C(
      h._vnode || null,
      p,
      h,
      null,
      null,
      null,
      _
    ), h._vnode = p, rt || (rt = !0, Mi(w), Wo(), rt = !1);
  }, St = {
    p: C,
    um: xe,
    m: Ge,
    r: q,
    mt: Z,
    mc: Ie,
    pc: Oe,
    pbc: Et,
    n: ze,
    o: e
  };
  return {
    render: ln,
    hydrate: void 0,
    createApp: sl(ln)
  };
}
function Ms({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Dt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function yl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function lr(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (X(s) && X(i))
    for (let o = 0; o < s.length; o++) {
      const a = s[o];
      let r = i[o];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[o] = pt(i[o]), r.el = a.el), !n && r.patchFlag !== -2 && lr(a, r)), r.type === gs && (r.patchFlag === -1 && (r = i[o] = pt(r)), r.el = a.el), r.type === bt && !r.el && (r.el = a.el);
    }
}
function bl(e) {
  const t = e.slice(), n = [0];
  let s, i, o, a, r;
  const l = e.length;
  for (s = 0; s < l; s++) {
    const m = e[s];
    if (m !== 0) {
      if (i = n[n.length - 1], e[i] < m) {
        t[s] = i, n.push(s);
        continue;
      }
      for (o = 0, a = n.length - 1; o < a; )
        r = o + a >> 1, e[n[r]] < m ? o = r + 1 : a = r;
      m < e[n[o]] && (o > 0 && (t[s] = n[o - 1]), n[o] = s);
    }
  }
  for (o = n.length, a = n[o - 1]; o-- > 0; )
    n[o] = a, a = t[a];
  return n;
}
function cr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : cr(t);
}
function ki(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function ur(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? ur(t.subTree) : null;
}
const dr = (e) => e.__isSuspense;
function xl(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : Fa(e);
}
const W = /* @__PURE__ */ Symbol.for("v-fgt"), gs = /* @__PURE__ */ Symbol.for("v-txt"), bt = /* @__PURE__ */ Symbol.for("v-cmt"), Cs = /* @__PURE__ */ Symbol.for("v-stc"), Bt = [];
let ke = null;
function N(e = !1) {
  Bt.push(ke = e ? null : []);
}
function fr() {
  Bt.pop(), ke = Bt[Bt.length - 1] || null;
}
let An = 1;
function Li(e, t = !1) {
  An += e, e < 0 && ke && t && (ke.hasOnce = !0);
}
function pr(e) {
  return e.dynamicChildren = An > 0 ? ke || Xt : null, fr(), An > 0 && ke && ke.push(e), e;
}
function V(e, t, n, s, i, o) {
  return pr(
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
function Tl(e, t, n, s, i) {
  return pr(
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
function mr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function un(e, t) {
  return e.type === t.type && e.key === t.key;
}
const hr = ({ key: e }) => e ?? null, Jn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? be(e) || /* @__PURE__ */ Ce(e) || le(e) ? { i: je, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, i = null, o = e === W ? 0 : 1, a = !1, r = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && hr(t),
    ref: t && Jn(t),
    scopeId: Xo,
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
  return r ? (es(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= be(n) ? 8 : 16), An > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  ke && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && ke.push(l), l;
}
const _t = El;
function El(e, t = null, n = null, s = 0, i = null, o = !1) {
  if ((!e || e === el) && (e = bt), mr(e)) {
    const r = nn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && es(r, n), An > 0 && !o && ke && (r.shapeFlag & 6 ? ke[ke.indexOf(e)] = r : ke.push(r)), r.patchFlag = -2, r;
  }
  if (kl(e) && (e = e.__vccOpts), t) {
    t = wl(t);
    let { class: r, style: l } = t;
    r && !be(r) && (t.class = et(r)), me(l) && (/* @__PURE__ */ hi(l) && !X(l) && (l = Ze({}, l)), t.style = ai(l));
  }
  const a = be(e) ? 1 : dr(e) ? 128 : ms(e) ? 64 : me(e) ? 4 : le(e) ? 2 : 0;
  return u(
    e,
    t,
    n,
    s,
    i,
    a,
    o,
    !0
  );
}
function wl(e) {
  return e ? /* @__PURE__ */ hi(e) || sr(e) ? Ze({}, e) : e : null;
}
function nn(e, t, n = !1, s = !1) {
  const { props: i, ref: o, patchFlag: a, children: r, transition: l } = e, m = t ? Sl(i || {}, t) : i, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: m,
    key: m && hr(m),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? X(o) ? o.concat(Jn(t)) : [o, Jn(t)] : Jn(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: r,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== W ? a === -1 ? 16 : a | 16 : a,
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
  return l && s && _i(
    d,
    l.clone(d)
  ), d;
}
function dt(e = " ", t = 0) {
  return _t(gs, null, e, t);
}
function We(e = "", t = !1) {
  return t ? (N(), Tl(bt, null, e)) : _t(bt, null, e);
}
function nt(e) {
  return e == null || typeof e == "boolean" ? _t(bt) : X(e) ? _t(
    W,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : mr(e) ? pt(e) : _t(gs, null, String(e));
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
      !i && !sr(t) ? t._ctx = je : i === 3 && je && (je.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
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
function Sl(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = et([t.class, s.class]));
      else if (i === "style")
        t.style = ai([t.style, s.style]);
      else if (as(i)) {
        const o = t[i], a = s[i];
        a && o !== a && !(X(o) && o.includes(a)) ? t[i] = o ? [].concat(o, a) : a : a == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ls(i) && (t[i] = a);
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
const Al = qo();
let Il = 0;
function Ml(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Al, o = {
    uid: Il++,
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
    scope: new ua(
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
    propsOptions: pl(s, i),
    emitsOptions: rl(s, i),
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = ol.bind(null, o), e.ce && e.ce(o), o;
}
let kt = null;
const Cl = () => kt || je;
let ts, In;
{
  const e = ds(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (o) => {
      i.length > 1 ? i.forEach((a) => a(o)) : i[0](o);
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
const bi = (e) => {
  const t = kt;
  return ts(e), e.scope.on(), () => {
    e.scope.off(), ts(t);
  };
}, Oi = () => {
  kt && kt.scope.off(), ts(null);
};
function gr(e) {
  return e.vnode.shapeFlag & 4;
}
let Mn = !1;
function Pl(e, t = !1, n = !1) {
  t && In(t);
  const { props: s, children: i } = e.vnode, o = gr(e);
  dl(e, s, o, t), hl(e, i, n || t);
  const a = o ? Rl(e, t) : void 0;
  return t && In(!1), a;
}
function Rl(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, tl);
  const { setup: s } = n;
  if (s) {
    Nt();
    const i = e.setupContext = s.length > 1 ? Vl(e) : null, o = bi(e), a = Vn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = xo(a);
    if (Vt(), o(), (r || e.sp) && !bn(e) && Ya(e), r) {
      if (a.then(Oi, Oi), t)
        return a.then((l) => {
          In(!0);
          try {
            Gi(e, l, t);
          } finally {
            In(!1);
          }
        }).catch((l) => {
          ps(l, e, 0);
        });
      e.asyncDep = a;
    } else
      Gi(e, a);
  } else
    _r(e);
}
function Gi(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = Bo(t)), _r(e);
}
function _r(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ft);
}
const Nl = {
  get(e, t) {
    return Se(e, "get", ""), e[t];
  }
};
function Vl(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Nl),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function _s(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Bo(Pa(e.exposed)), {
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
function kl(e) {
  return le(e) && "__vccOpts" in e;
}
const ve = (e, t) => /* @__PURE__ */ La(e, t, Mn), Ll = "3.5.41";
let Xs;
const Di = typeof window < "u" && window.trustedTypes;
if (Di)
  try {
    Xs = /* @__PURE__ */ Di.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const vr = Xs ? (e) => Xs.createHTML(e) : (e) => e, Ol = "http://www.w3.org/2000/svg", Gl = "http://www.w3.org/1998/Math/MathML", ft = typeof document < "u" ? document : null, $i = ft && /* @__PURE__ */ ft.createElement("template"), Dl = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? ft.createElementNS(Ol, e) : t === "mathml" ? ft.createElementNS(Gl, e) : n ? ft.createElement(e, { is: n }) : ft.createElement(e);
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
    const a = n ? n.previousSibling : t.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      $i.innerHTML = vr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = $i.content;
      if (s === "svg" || s === "mathml") {
        const l = r.firstChild;
        for (; l.firstChild; )
          r.appendChild(l.firstChild);
        r.removeChild(l);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, $l = /* @__PURE__ */ Symbol("_vtc");
function Fl(e, t, n) {
  const s = e[$l];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Fi = /* @__PURE__ */ Symbol("_vod"), Ul = /* @__PURE__ */ Symbol("_vsh"), jl = /* @__PURE__ */ Symbol(""), Bl = /(?:^|;)\s*display\s*:/;
function Hl(e, t, n) {
  const s = e.style, i = be(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (be(t))
        for (const a of t.split(";")) {
          const r = a.slice(0, a.indexOf(":")).trim();
          n[r] == null && mn(s, r, "");
        }
      else
        for (const a in t)
          n[a] == null && mn(s, a, "");
    for (const a in n) {
      a === "display" && (o = !0);
      const r = n[a];
      r != null ? zl(
        e,
        a,
        !be(t) && t ? t[a] : void 0,
        r
      ) || mn(s, a, r) : mn(s, a, "");
    }
  } else if (i) {
    if (t !== n) {
      const a = s[jl];
      a && (n += ";" + a), s.cssText = n, o = Bl.test(n);
    }
  } else t && e.removeAttribute("style");
  Fi in e && (e[Fi] = o ? s.display : "", e[Ul] && (s.display = "none"));
}
const Ui = /\s*!important$/;
function mn(e, t, n) {
  if (X(n))
    n.forEach((s) => mn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Kl(e, t);
    Ui.test(n) ? e.setProperty(
      Ht(s),
      n.replace(Ui, ""),
      "important"
    ) : e[s] = n;
  }
}
const ji = ["Webkit", "Moz", "ms"], Ps = {};
function Kl(e, t) {
  const n = Ps[t];
  if (n)
    return n;
  let s = Je(t);
  if (s !== "filter" && s in e)
    return Ps[t] = s;
  s = wo(s);
  for (let i = 0; i < ji.length; i++) {
    const o = ji[i] + s;
    if (o in e)
      return Ps[t] = o;
  }
  return t;
}
function zl(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && be(s) && n === s;
}
const Bi = "http://www.w3.org/1999/xlink";
function Hi(e, t, n, s, i, o = la(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Bi, t.slice(6, t.length)) : e.setAttributeNS(Bi, t, n) : n == null || o && !Ao(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : it(n) ? String(n) : n
  );
}
function Ki(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? vr(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const r = o === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = Ao(n) : n == null && r === "string" ? (n = "", a = !0) : r === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(i || t);
}
function gt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Wl(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const zi = /* @__PURE__ */ Symbol("_vei");
function Jl(e, t, n, s, i = null) {
  const o = e[zi] || (e[zi] = {}), a = o[t];
  if (s && a)
    a.value = s;
  else {
    const [r, l] = Zl(t);
    if (s) {
      const m = o[t] = ec(
        s,
        i
      );
      gt(e, r, m, l);
    } else a && (Wl(e, r, a, l), o[t] = void 0);
  }
}
const Xl = /(Once|Passive|Capture)$/, Yl = /^on:?(?:Once|Passive|Capture)$/;
function Zl(e) {
  let t, n;
  for (; (n = e.match(Xl)) && !Yl.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ht(e.slice(2)), t];
}
let Rs = 0;
const Ql = /* @__PURE__ */ Promise.resolve(), ql = () => Rs || (Ql.then(() => Rs = 0), Rs = Date.now());
function ec(e, t) {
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
      const a = i.slice(), r = [s];
      for (let l = 0; l < a.length && !s._stopped; l++) {
        const m = a[l];
        m && ot(
          m,
          t,
          5,
          r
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
  return n.value = e, n.attached = ql(), n;
}
const Wi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, tc = (e, t, n, s, i, o) => {
  const a = i === "svg";
  t === "class" ? Fl(e, s, a) : t === "style" ? Hl(e, n, s) : as(t) ? ls(t) || Jl(e, t, n, s, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : nc(e, t, s, a)) ? (Ki(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Hi(e, t, s, a, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (sc(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !be(s))) ? Ki(e, Je(t), s, o, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Hi(e, t, s, a));
};
function nc(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wi(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Wi(t) && be(n) ? !1 : t in e;
}
function sc(e, t) {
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
function ic(e) {
  e.target.composing = !0;
}
function Ji(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Le = /* @__PURE__ */ Symbol("_assign"), Dn = /* @__PURE__ */ Symbol("_initialValue");
function Ns(e, t, n) {
  return t && (e = e.trim()), n && (e = us(e)), e;
}
const re = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Dn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Dn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Le] = Lt(i);
    const o = s || i.props && i.props.type === "number";
    gt(e, t ? "change" : "input", (a) => {
      a.target.composing || e[Le](Ns(e.value, n, o));
    }), (n || o) && gt(e, "change", () => {
      e.value = Ns(e.value, n, o);
    }), t || (gt(e, "compositionstart", ic), gt(e, "compositionend", Ji), gt(e, "change", Ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", o = e[Dn];
    delete e[Dn], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[Le](Ns(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: o } }, a) {
    if (e[Le] = Lt(a), e.composing) return;
    const r = (o || e.type === "number") && !/^0\d/.test(e.value) ? us(e.value) : e.value, l = t ?? "";
    if (r === l)
      return;
    const m = e.getRootNode();
    (m instanceof Document || m instanceof ShadowRoot) && m.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l);
  }
}, Ys = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Le] = Lt(n), gt(e, "change", () => {
      const s = e._modelValue, i = sn(e), o = e.checked, a = e[Le];
      if (X(s)) {
        const r = li(s, i), l = r !== -1;
        if (o && !l)
          a(s.concat(i));
        else if (!o && l) {
          const m = [...s];
          m.splice(r, 1), a(m);
        }
      } else if (on(s)) {
        const r = new Set(s);
        o ? r.add(i) : r.delete(i), a(r);
      } else
        a(yr(e, o));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Xi,
  beforeUpdate(e, t, n) {
    e[Le] = Lt(n), Xi(e, t, n);
  }
};
function Xi(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (X(t))
    i = li(t, s.props.value) > -1;
  else if (on(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = Rt(t, yr(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const oc = {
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
      ), e._assigning = !0, Ko(() => {
        e._assigning = !1;
      });
    }), e[Le] = Lt(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Yi(e, t);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Le] = Lt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Yi(e, t);
  }
};
function Yi(e, t) {
  const n = e.multiple, s = X(t);
  if (!(n && !s && !on(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const a = e.options[i], r = sn(a);
      if (n)
        if (s) {
          const l = typeof r;
          l === "string" || l === "number" ? a.selected = t.some((m) => String(m) === String(r)) : a.selected = li(t, r) > -1;
        } else
          a.selected = t.has(r);
      else if (Rt(sn(a), t)) {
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
function yr(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Vs = {
  created(e, t, n) {
    $n(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    $n(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    $n(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    $n(e, t, n, s, "updated");
  }
};
function rc(e, t) {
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
          return oc;
        default:
          return re;
      }
  }
}
function $n(e, t, n, s, i) {
  const a = rc(
    e.tagName,
    n.props && n.props.type
  )[i];
  a && a(e, t, n, s);
}
const ac = /* @__PURE__ */ Ze({ patchProp: tc }, Dl);
let Zi;
function lc() {
  return Zi || (Zi = _l(ac));
}
const cc = ((...e) => {
  const t = lc().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = dc(s);
    if (!i) return;
    const o = t._component;
    !le(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const a = n(i, !1, uc(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), a;
  }, t;
});
function uc(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function dc(e) {
  return be(e) ? document.querySelector(e) : e;
}
const fc = "tavern_multi_tts_cache", Ue = "audio_cache", pc = 1, Qi = 100, qi = 50 * 1024 * 1024;
function eo(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function mc(e) {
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
async function hc(e) {
  const t = mc(e), n = JSON.stringify(t);
  if (Object.keys(t).some((i) => /api[_-]?key|authorization|token|secret|password/i.test(i)))
    throw new Error("音频缓存键不得包含密钥字段");
  const s = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n));
  return [...new Uint8Array(s)].map((i) => i.toString(16).padStart(2, "0")).join("");
}
function gc() {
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
function _c(e, t) {
  let n = null, s = null, i = 0;
  function o(r) {
    n = r, r.onversionchange = () => {
      r.close(), n === r && (n = null);
    };
    const l = r.onclose;
    return r.onclose = (m) => {
      n === r && (n = null), typeof l == "function" && l.call(r, m);
    }, r;
  }
  async function a() {
    return n || (s ? await s : (s = new Promise((r, l) => {
      const m = e.open(t, pc);
      i += 1, m.onupgradeneeded = () => {
        const d = m.result;
        d.objectStoreNames.contains(Ue) || d.createObjectStore(Ue, { keyPath: "key" });
      }, m.onsuccess = () => r(o(m.result)), m.onerror = () => l(m.error ?? Error("IndexedDB 打开失败"));
    }).finally(() => {
      s = null;
    }), await s));
  }
  return {
    getDb: a,
    close() {
      n?.close(), n = null;
    },
    getOpenCount() {
      return i;
    }
  };
}
function vc(e, t) {
  const n = _c(e, t);
  async function s() {
    return await n.getDb();
  }
  return {
    async get(i) {
      const o = await s();
      return await new Promise((a, r) => {
        const m = o.transaction(Ue, "readonly").objectStore(Ue).get(i);
        m.onsuccess = () => a(m.result), m.onerror = () => r(m.error ?? Error("读取缓存失败"));
      });
    },
    async put(i) {
      const o = await s();
      await new Promise((a, r) => {
        const l = o.transaction(Ue, "readwrite");
        l.objectStore(Ue).put(i), l.oncomplete = () => a(), l.onerror = () => r(l.error ?? Error("写入缓存失败"));
      });
    },
    async delete(i) {
      const o = await s();
      await new Promise((a, r) => {
        const l = o.transaction(Ue, "readwrite");
        l.objectStore(Ue).delete(i), l.oncomplete = () => a(), l.onerror = () => r(l.error ?? Error("删除缓存失败"));
      });
    },
    async clear() {
      const i = await s();
      await new Promise((o, a) => {
        const r = i.transaction(Ue, "readwrite");
        r.objectStore(Ue).clear(), r.oncomplete = () => o(), r.onerror = () => a(r.error ?? Error("清空缓存失败"));
      });
    },
    async getAll() {
      const i = await s();
      return await new Promise((o, a) => {
        const l = i.transaction(Ue, "readonly").objectStore(Ue).openCursor(), m = [];
        l.onsuccess = () => {
          const d = l.result;
          if (!d) {
            o(m);
            return;
          }
          m.push(d.value), d.continue();
        }, l.onerror = () => a(l.error ?? Error("读取缓存记录失败"));
      });
    }
  };
}
async function yc(e) {
  const t = await e.getAll();
  let n = t.reduce((o, a) => o + (a.blob?.size ?? 0), 0);
  if (t.length <= Qi && n <= qi)
    return;
  const s = [...t].sort((o, a) => o.created_at - a.created_at);
  let i = t.length;
  for (const o of s) {
    if (i <= Qi && n <= qi)
      break;
    await e.delete(o.key), i -= 1, n -= o.blob?.size ?? 0;
  }
}
function bc(e) {
  const t = e?.backend === "memory" ? gc() : vc(
    e?.indexedDB ?? indexedDB,
    e?.dbName ?? fc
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
      }), await yc(t);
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
      const o = (await t.getAll()).sort((r, l) => l.created_at - r.created_at), a = Math.max(0, (n - 1) * s);
      return {
        items: o.slice(a, a + s).map((r) => ({
          key: r.key,
          size: r.blob?.size ?? 0,
          createdAt: r.created_at
        })),
        total: o.length,
        totalBytes: o.reduce((r, l) => r + (l.blob?.size ?? 0), 0)
      };
    }
  };
}
const vs = bc({
  backend: typeof indexedDB > "u" ? "memory" : "indexeddb"
});
function xc(e) {
  return vs.get(e);
}
function Tc(e, t) {
  return vs.set(e, t);
}
function br() {
  return vs.clear();
}
function Ec() {
  return vs.stats();
}
let It = null, Xn = null;
function xr() {
  It && (It.pause(), Xn?.());
}
function Tr(e, t, n, s, i) {
  const o = URL.createObjectURL(e), a = new Audio(o);
  let r = "paused";
  const l = () => {
    URL.revokeObjectURL(o), It === a && (It = null, Xn = null);
  }, m = () => {
    It && It !== a && (It.pause(), Xn?.()), It = a, Xn = l;
  };
  a.onplay = () => {
    r = "playing", t?.();
  }, a.onpause = () => {
    r === "ended" || r === "error" || (r = "paused", i?.());
  }, a.onended = () => {
    r = "ended", l(), n?.();
  }, a.onerror = (g) => {
    r = "error", l(), s?.(g);
  };
  const d = async () => {
    m();
    try {
      await a.play();
    } catch (g) {
      throw r = "error", l(), s?.(g), g;
    }
  };
  return d().catch(() => {
  }), {
    stop: () => {
      r = "ended", a.pause(), l();
    },
    pause: () => {
      r === "playing" && a.pause();
    },
    resume: d,
    restart: async () => {
      a.currentTime = 0, await d();
    },
    getState: () => r
  };
}
function Er(e) {
  return [...e].map((n) => n.charCodeAt(0) < 32 || '<>:"/\\|?*'.includes(n) ? "_" : n).join("").trim() || "audio.mp3";
}
function wc(e, t, n = "mp3") {
  return Er(`tavern_multi_tts_${e}_${t}.${n}`);
}
function Sc(e, t) {
  const n = Er(t), s = URL.createObjectURL(e), i = URL.revokeObjectURL.bind(URL), o = document.createElement("a");
  o.href = s, o.download = n, document.body.appendChild(o), o.click(), o.remove(), window.setTimeout(() => i(s), 0);
}
const Ac = "Tavern Multi-TTS", ks = "tavern_multi_tts", Ic = "1.0.0", Ls = "tavern-multi-tts-root", Ae = "[Tavern Multi-TTS]", ns = ["ZH", "EN", "JA", "AR", "ES"], xi = ["s3-pro-free", "s3-pro", "drama-3"], wr = 3, Sr = [
  "speech-02-hd",
  "speech-02-turbo",
  "speech-2.8-hd",
  "speech-2.8-turbo",
  "speech-2.6-hd",
  "speech-2.6-turbo"
], Ar = [
  "<VOICE_RULE>",
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  "char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。",
  "不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。",
  "可在台词内自然穿插以下英文圆括号语气词（克制使用，禁止使用表外括号词）：",
  "(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)",
  '示例：<say char="角色名">(laughs)你好呀！</say>',
  "</VOICE_RULE>"
].join(`
`), Ir = [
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
`), Mr = [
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
`), Mc = [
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
], Cc = [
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
], Pc = [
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
  schemaVersion: wr,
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
  injectTemplate: Ar,
  indexTtsInjectTemplate: Ir,
  fishAudioInjectTemplate: Mr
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
function Gs(e, t) {
  return typeof e == "boolean" ? e : t;
}
function Ve(e, t, n, s, i = !1) {
  const o = typeof e == "number" ? e : Number(e);
  if (!Number.isFinite(o))
    return s;
  const a = i ? Math.round(o) : o;
  return Math.min(n, Math.max(t, a));
}
function Rc(e) {
  return e === "minimax" || e === "local_gsvi" || e === "index_tts" || e === "fish_audio" ? e : "minimax";
}
function Cr(e) {
  return ns.includes(String(e)) ? e : xt.indexTtsLanguage;
}
function Nc(e) {
  return e === "s2.1-pro-free" ? "s3-pro-free" : e === "s2.1-pro" ? "s3-pro" : xi.find((t) => t === e) ?? xt.fishAudioModel;
}
function Vc(e) {
  return e === "beijing" ? "beijing" : "international";
}
function kc(e) {
  return Sr.includes(String(e)) ? e : xt.model;
}
function Lc(e) {
  return e === "manual" || e === "auto_first_n" || e === "auto_all" ? e : xt.prefetchMode;
}
function Oc(e) {
  return e === "user" || e === "assistant" || e === "system" ? e : xt.injectRole;
}
function Gc(e) {
  return e === "zh" || e === "en" || e === "ja" ? e : xt.testLanguage;
}
function Dc(e) {
  return e === "wav" ? "wav" : "mp3";
}
function Pr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    minimaxVoiceId: te(t.minimaxVoiceId, "").trim()
  })).filter((t) => t.characterName || t.minimaxVoiceId) : [];
}
function $c(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Pr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Rr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    gsviVoiceId: te(t.gsviVoiceId, "").trim(),
    gsviLanguage: te(t.gsviLanguage, "").trim(),
    gsviEmotion: te(t.gsviEmotion, "").trim()
  })).filter((t) => t.characterName || t.gsviVoiceId) : [];
}
function Fc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Rr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Nr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    indexTtsVoiceId: te(t.indexTtsVoiceId, "").trim(),
    indexTtsLanguage: Cr(t.indexTtsLanguage)
  })).filter((t) => t.characterName || t.indexTtsVoiceId) : [];
}
function Uc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Nr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Vr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    fishAudioReferenceId: te(t.fishAudioReferenceId, "").trim()
  })).filter((t) => t.characterName || t.fishAudioReferenceId) : [];
}
function jc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Vr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Bc(e, t) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function qt(e) {
  const t = Tt(e) ? e : {};
  return {
    schemaVersion: wr,
    enabled: Gs(t.enabled, xt.enabled),
    ttsEngine: Rc(t.ttsEngine),
    apiKey: te(t.apiKey, ""),
    groupId: te(t.groupId, ""),
    voiceId: te(t.voiceId, ""),
    voiceCatalogSelectedId: te(t.voiceCatalogSelectedId, ""),
    minimaxRegion: Vc(t.minimaxRegion),
    testLanguage: Gc(t.testLanguage),
    model: kc(t.model),
    speed: Ve(t.speed, 0.5, 2, 1),
    vol: Ve(t.vol, 0, 10, 1),
    requestTimeoutMs: Ve(t.requestTimeoutMs, 1e3, 3e4, 15e3, !0),
    maxConcurrency: Ve(t.maxConcurrency, 1, 10, 3, !0),
    prefetchMode: Lc(t.prefetchMode),
    prefetchFirstCount: Ve(t.prefetchFirstCount, 1, 10, 2, !0),
    localGsviBaseUrl: te(t.localGsviBaseUrl, ""),
    localGsviAuthToken: te(t.localGsviAuthToken, ""),
    localGsviModel: te(t.localGsviModel, ""),
    localGsviFormat: Dc(t.localGsviFormat),
    localGsviUseReferenceAudio: Gs(t.localGsviUseReferenceAudio, !1),
    localGsviCharacter: te(t.localGsviCharacter, ""),
    localGsviLanguage: te(t.localGsviLanguage, "ja"),
    localGsviEmotion: te(t.localGsviEmotion, ""),
    localGsviReferenceText: te(t.localGsviReferenceText, ""),
    localGsviTopK: Ve(t.localGsviTopK, 1, 200, 20, !0),
    localGsviTopP: Ve(t.localGsviTopP, 0, 1, 0.7),
    localGsviTemperature: Ve(t.localGsviTemperature, 0, 2, 0.7),
    localGsviTextLang: te(t.localGsviTextLang, "多语种混合"),
    localGsviTextSplitMethod: te(t.localGsviTextSplitMethod, "按标点符号切"),
    localGsviBatchSize: Ve(t.localGsviBatchSize, 1, 8, 1, !0),
    characterMappings: Pr(t.characterMappings),
    characterMappingPresets: $c(t.characterMappingPresets),
    gsviCharacterMappings: Rr(t.gsviCharacterMappings),
    gsviCharacterMappingPresets: Fc(t.gsviCharacterMappingPresets),
    indexTtsBaseUrl: te(t.indexTtsBaseUrl, xt.indexTtsBaseUrl),
    indexTtsVoiceId: te(t.indexTtsVoiceId, ""),
    indexTtsLanguage: Cr(t.indexTtsLanguage),
    indexTtsCharacterMappings: Nr(t.indexTtsCharacterMappings),
    indexTtsCharacterMappingPresets: Uc(t.indexTtsCharacterMappingPresets),
    indexTtsDurationFactor: Ve(t.indexTtsDurationFactor, 0.5, 2, 1),
    indexTtsEmoWeight: Ve(t.indexTtsEmoWeight, 0, 1, 0.8),
    fishAudioApiKey: te(t.fishAudioApiKey, ""),
    fishAudioModel: Nc(t.fishAudioModel),
    fishAudioReferenceId: te(t.fishAudioReferenceId, ""),
    fishAudioSpeed: Ve(t.fishAudioSpeed, 0.5, 2, 1),
    fishAudioVolume: Bc(t.fishAudioVolume, 0),
    fishAudioCharacterMappings: Vr(t.fishAudioCharacterMappings),
    fishAudioCharacterMappingPresets: jc(
      t.fishAudioCharacterMappingPresets
    ),
    injectEnabled: Gs(t.injectEnabled, !0),
    injectDepth: Ve(t.injectDepth, 0, 50, 1, !0),
    injectRole: Oc(t.injectRole),
    injectTemplate: Os(
      t.injectTemplate,
      Ar,
      Mc
    ),
    indexTtsInjectTemplate: Os(
      t.indexTtsInjectTemplate,
      Ir,
      Cc
    ),
    fishAudioInjectTemplate: Os(
      t.fishAudioInjectTemplate,
      Mr,
      Pc
    )
  };
}
function Ct(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Hc(e, t) {
  return e.enabled !== t.enabled || e.injectEnabled !== t.injectEnabled || e.injectDepth !== t.injectDepth || e.injectRole !== t.injectRole || e.injectTemplate !== t.injectTemplate || e.indexTtsInjectTemplate !== t.indexTtsInjectTemplate || e.fishAudioInjectTemplate !== t.fishAudioInjectTemplate || e.ttsEngine !== t.ttsEngine || !Ct(e.characterMappings, t.characterMappings) || !Ct(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Ct(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Ct(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function Kc(e, t) {
  return e.enabled !== t.enabled || e.ttsEngine !== t.ttsEngine || !Ct(e.characterMappings, t.characterMappings) || !Ct(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Ct(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Ct(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function zc(e, t) {
  return {
    syncInjection: Hc(e, t),
    refreshDecorations: Kc(e, t)
  };
}
function Wc(e, t, n = {}) {
  let s = !1, i = !1, o = null, a = null, r = null;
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
    return P ? (r = document.createElement("div"), r.id = Ls, r.dataset.tavernMultiTts = "settings", P.appendChild(r), t.mount(r, l()), a = e.onPageHide(() => {
      g({ removeSettings: !1 });
    }), s = !0, n.startRuntime?.(), console.info(`${Ae} settings panel mounted`), !0) : !1;
  }
  function g(C) {
    n.stopRuntime?.(), n.stopPlayback?.(), o?.(), o = null, i = !1, a?.(), a = null, t.unmount(), (r ?? document.getElementById(Ls))?.remove(), r = null, s = !1, C.removeSettings && e.removeSettings();
  }
  function y() {
    s || i || (m(), !d() && (i = !0, o = e.onAppReady(() => {
      const C = i;
      i = !1;
      const P = o;
      o = null, P?.(), C && (d() || console.error(
        `${Ae} 未找到扩展设置容器 (#extensions_settings2 / #extensions_settings)，无法挂载设置面板`
      ));
    })));
  }
  function T(C) {
    const P = l();
    P.enabled = C, e.writeSettings(P), n.syncInjection?.(), n.refreshDecorations?.();
  }
  function O(C) {
    const P = l();
    P.injectEnabled = C, e.writeSettings(P), n.syncInjection?.();
  }
  return {
    activate: y,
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
      const H = zc(P, l());
      H.syncInjection && n.syncInjection?.(), H.refreshDecorations && n.refreshDecorations?.();
    },
    setEnabled: T,
    setInjectEnabled: O,
    isActive() {
      return s;
    }
  };
}
function Jc() {
  return document.querySelector("#extensions_settings2") ?? document.querySelector("#extensions_settings");
}
class k extends Error {
  code;
  status;
  constructor(t, n, s) {
    super(t), this.name = "TtsRequestError", this.code = n, this.status = s;
  }
}
function kr(e) {
  return e instanceof k;
}
function Xc(e) {
  return new k(`请求超时（${e}ms），请检查网络或增大超时时间`, "timeout");
}
function Yc() {
  return new k("请求已取消", "cancelled");
}
async function vt(e, t, n, s) {
  const i = new AbortController();
  let o = !1, a = !1, r = null;
  const l = () => {
    a || (a = !0, clearTimeout(d), g?.removeEventListener("abort", y));
  }, m = () => o && !g?.aborted ? Xc(s) : Yc(), d = setTimeout(() => {
    o = !0, i.abort("timeout");
  }, s), g = n.signal, y = () => {
    i.abort(g?.reason ?? "cancelled");
  };
  g && (g.aborted ? i.abort(g.reason ?? "cancelled") : g.addEventListener("abort", y, { once: !0 }));
  const T = () => {
    r?.(m());
  };
  i.signal.addEventListener("abort", T);
  const O = () => new Promise((P, H) => {
    if (i.signal.aborted) {
      H(m());
      return;
    }
    r = H;
  }), C = async (P) => {
    try {
      return await Promise.race([P, O()]);
    } catch (H) {
      throw H instanceof k ? H : i.signal.aborted ? m() : H;
    } finally {
      l(), i.signal.removeEventListener("abort", T);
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
    throw l(), i.signal.removeEventListener("abort", T), P instanceof k ? P : i.signal.aborted ? m() : P;
  }
}
function en(e, t) {
  return `${e.replace(/\/+$/, "")}${t.startsWith("/") ? "" : "/"}${t}`;
}
function Zc(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function Qc(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
const qc = /api[_-]?key|authorization|token|secret|cookie|password/i;
function ss(e) {
  if (typeof e == "string")
    return e.length > 80 ? `${e.slice(0, 80)}…(len=${e.length})` : e;
  if (Array.isArray(e))
    return e.map((n) => ss(n));
  if (!e || typeof e != "object")
    return e;
  const t = {};
  for (const [n, s] of Object.entries(e)) {
    if (qc.test(n)) {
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
const Lr = "IndexTTS-2.5", Zs = "indextts", Qs = "1", qs = "2.5";
function Cn(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function eu(e) {
  return ns.includes(String(e));
}
function tu(e) {
  const t = {
    model: Lr,
    input: e.text,
    voice: e.voiceId.trim(),
    response_format: "wav",
    language: e.language,
    duration_factor: e.durationFactor,
    emo_weight: e.emoWeight
  };
  return e.emotion && Object.keys(e.emotion).length > 0 && (t.emotion = e.emotion), t;
}
function nu(e) {
  if (!e.baseUrl.trim())
    throw new k("请先填写 IndexTTS 服务地址", "config");
  if (!e.voiceId.trim())
    throw new k("请先选择 IndexTTS 音色预设", "config");
  if (!eu(e.language))
    throw new k("IndexTTS 语言必须是 ZH、EN、JA、AR 或 ES", "config");
  if (!e.text.trim())
    throw new k("IndexTTS 合成文本为空", "config");
}
function su(e) {
  return (e ?? "").split(";")[0]?.trim().toLowerCase() === "audio/wav";
}
function iu(e, t) {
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
async function Ds(e) {
  try {
    const t = await e.text();
    try {
      return iu(JSON.parse(t), e.status);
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
function ou(e) {
  return e.service !== Zs ? `IndexTTS 健康检查失败：服务名无效（期望 ${Zs}）` : e.api_version !== Qs ? `IndexTTS 健康检查失败：API 版本不匹配（期望 ${Qs}）` : e.model_version !== qs ? `IndexTTS 健康检查失败：模型版本不匹配（期望 ${qs}）` : e.model_loaded !== !0 ? "IndexTTS 服务在线，但模型尚未加载。请先在服务端加载模型后再试。" : e.ok !== !0 ? "IndexTTS 服务报告未就绪" : "IndexTTS 健康检查响应结构无效";
}
function ru(e) {
  return Cn(e) ? e.ok === !0 && e.service === Zs && e.api_version === Qs && e.model_version === qs && e.model_loaded === !0 ? { ok: !0, message: "IndexTTS 服务在线，模型已加载（IndexTTS-2.5）" } : { ok: !1, message: ou(e) } : { ok: !1, message: "IndexTTS 健康检查响应结构无效" };
}
function au(e) {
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
function lu(e) {
  return e instanceof k ? { ok: !1, message: e.message } : {
    ok: !1,
    message: "无法连接 IndexTTS 服务。请确认服务已启动，并检查地址是否正确。"
  };
}
function cu(e) {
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
          throw await Ds(i);
        const o = await i.json();
        return ru(o);
      } catch (i) {
        return lu(i);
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
        throw await Ds(i);
      return au(await i.json());
    },
    async synthesize(n) {
      if (n.engine !== "index_tts")
        throw new k("IndexTTS 适配器收到了错误的引擎请求", "config");
      nu(n);
      const s = tu(n), i = en(n.baseUrl.trim(), "/v1/audio/speech");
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
        throw await Ds(o);
      const a = o.headers.get("content-type");
      if (!su(a))
        throw o.close(), new k(
          `IndexTTS 合成失败：响应类型不是 audio/wav（当前：${a || "缺失"}）`,
          "missing_audio",
          o.status
        );
      const r = await o.blob();
      if (!r || r.size <= 0)
        throw new k("IndexTTS 合成失败：返回的音频为空", "missing_audio");
      return r;
    }
  };
}
const Or = "https://api.fish.audio", uu = `${Or}/model`, Gr = `${Or}/v1/tts`, to = "无法连接 Fish Audio 服务，请检查网络或代理", du = /* @__PURE__ */ new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/mpeg3",
  "audio/x-mpeg",
  "audio/x-mpeg-3"
]), fu = /* @__PURE__ */ new Set([
  "training",
  "failed",
  "deleted",
  "disabled",
  "unavailable"
]);
function pu(e) {
  return xi.some((t) => t === e);
}
function ei(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Ti(e) {
  return e.trim().replace(/^Bearer\s+/i, "").trim();
}
function mu(e) {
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
function hu() {
  return `${uu}?self=true&page_size=100&page_number=1`;
}
function gu(e) {
  if (!Ti(e.apiKey))
    throw new k("请先填写 Fish Audio API Key", "config");
  if (!pu(e.model))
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
function _u(e, t) {
  return e === 401 ? "API Key 无效" : e === 402 ? "余额或套餐不可用" : e === 404 ? t === "synthesize" ? "reference_id 不存在" : "模型列表接口不存在" : e === 422 ? "请求参数错误" : e === 429 ? "请求频率限制" : e >= 500 ? "Fish Audio 服务异常" : `HTTP ${e}`;
}
async function vu(e, t) {
  let n;
  try {
    n = await e.json();
  } catch (i) {
    if (i instanceof k && i.code !== "invalid_json") throw i;
    return "";
  }
  if (!ei(n)) return "";
  const s = [n.message, n.detail].find((i) => typeof i == "string" && !!i.trim())?.trim();
  return !s || s.includes(Ti(t.apiKey)) || t.text.trim() && s.includes(t.text.trim()) || /authorization|bearer|api[_ -]?key|token|cookie|password|secret|https?:|[\r\n<>]/i.test(s) ? "" : s.length > 160 ? `${s.slice(0, 160)}…` : s;
}
function yu(e) {
  if (!ei(e) || !Array.isArray(e.items))
    throw new k("Fish Audio 模型列表结构无效：缺少 items 数组", "invalid_json");
  const t = [];
  for (const n of e.items) {
    if (!ei(n) || typeof n._id != "string" || !n._id.trim() || typeof n.type == "string" && n.type !== "tts" || typeof n.state == "string" && fu.has(n.state) || n.dmca_taken_down === !0 || n.pvc_release_state === "retiring")
      continue;
    const s = n._id.trim(), i = typeof n.title == "string" && n.title.trim() ? n.title.trim() : s, o = typeof n.description == "string" && n.description.trim() ? [n.description.trim()] : void 0, a = Array.isArray(n.languages) ? n.languages.filter(
      (r) => typeof r == "string" && !!r.trim()
    ) : void 0;
    t.push({
      id: s,
      name: i,
      description: o,
      source: "fish_audio",
      language: a?.[0],
      languages: a
    });
  }
  return t;
}
function bu(e) {
  const t = (e ?? "").split(";")[0]?.trim().toLowerCase();
  return du.has(t);
}
function xu(e) {
  const t = fetch;
  async function n(i, o, a) {
    const r = Ti(i.apiKey);
    if (!r)
      throw new k("请先填写 Fish Audio API Key", "config");
    const l = `Bearer ${r}`, m = o === "models", d = m ? { method: "GET", headers: { Authorization: l, Accept: "application/json" } } : {
      method: "POST",
      headers: {
        Authorization: l,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        model: i.model
      },
      body: JSON.stringify(mu(i))
    };
    let g;
    try {
      if (g = await vt(
        t,
        m ? hu() : Gr,
        { ...d, signal: i.signal },
        i.timeoutMs
      ), !g.ok) {
        const y = await vu(g, i), T = _u(g.status, o);
        throw new k(
          `Fish Audio 请求失败：${T}${y ? `（${y}）` : ""}`,
          "http",
          g.status
        );
      }
      return await a(g);
    } catch (y) {
      throw y instanceof k ? y : new k(to, "http");
    } finally {
      g?.close();
    }
  }
  function s(i) {
    return n(
      i,
      "models",
      async (o) => yu(await o.json())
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
          message: o instanceof k ? o.message : to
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
      return gu(i), ys("fish_audio", "synthesize", {
        model: i.model,
        speed: i.speed,
        volume: i.volume,
        text: i.text
      }), n(i, "synthesize", async (o) => {
        if (!bu(o.headers.get("content-type")))
          throw new k(
            "Fish Audio 合成失败：响应类型不是 MP3 音频",
            "missing_audio",
            o.status
          );
        const a = await o.blob();
        if (!a || a.size <= 0)
          throw new k("Fish Audio 合成失败：返回的音频为空", "missing_audio");
        return new Blob([await a.arrayBuffer()], { type: "audio/mpeg" });
      });
    }
  };
}
const Tu = ["v2", "v3", "v4", "v2Pro"];
function Dr(e) {
  const t = e.trim();
  if (!t)
    return { modelName: "", version: "" };
  const n = t.lastIndexOf("|");
  return n < 0 ? { modelName: t, version: "" } : {
    modelName: t.slice(0, n).trim(),
    version: t.slice(n + 1).trim()
  };
}
function Eu(e) {
  const t = e.trim().toLowerCase();
  return t === "v2pro" ? "v2Pro" : t === "v2" || t === "v3" || t === "v4" ? t : e.trim();
}
function wu(e) {
  const t = e.trim();
  return t ? {
    英文: "英语",
    日文: "日语",
    韩文: "韩语"
  }[t] ?? t : "多语种混合";
}
function Su(e) {
  const t = Dr(e.modelId), n = t.modelName.trim(), s = Eu(t.version) || "v2Pro";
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
        text_lang: wu(e.textLang),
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
function Au(e) {
  if (!e.baseUrl.trim())
    throw new k("请先填写 Local-GSVI 服务地址", "config");
  if (!e.modelId.trim())
    throw new k("请先填写或选择 Local-GSVI 模型（modelName|version）", "config");
  if (!e.language.trim() || !e.emotion.trim())
    throw new k(
      "GSVI 生成要求映射完整：语种(prompt_lang)/情绪(emotion)不能为空",
      "config"
    );
  if (!Dr(e.modelId).modelName)
    throw new k("Local-GSVI 模型格式错误，期望 modelName|version", "config");
  if (!e.text.trim())
    throw new k("Local-GSVI 合成文本为空", "config");
}
function Re(e) {
  return typeof e == "object" && e !== null;
}
function Iu(e) {
  const t = e.replace(/^data:audio\/[a-zA-Z0-9.+-]+;base64,/i, "").trim();
  return t.length >= 16 && /^[A-Za-z0-9+/=\r\n]+$/.test(t);
}
function $r(e) {
  return e.trim().match(/^data:audio\/[a-zA-Z0-9.+-]+;base64,(.+)$/i)?.[1] ?? e.trim();
}
function Mu(e) {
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
    if (typeof o == "string" && Iu(o))
      return $r(o);
  return null;
}
function Cu(e) {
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
function Pu(e) {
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
function Ru(e) {
  const t = atob($r(e)), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function $s(e) {
  const t = e?.trim() ?? "";
  return t ? { Authorization: `Bearer ${t}` } : {};
}
function Nu(e) {
  const t = fetch;
  async function n(s, i, o, a, r) {
    const l = /^https?:\/\//i.test(i) ? i : en(s, i);
    let m = !1;
    try {
      m = Zc(s) === new URL(l).origin;
    } catch {
      m = !1;
    }
    const d = await vt(
      t,
      l,
      {
        method: "GET",
        headers: m ? $s(o) : {},
        signal: r
      },
      a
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
      for (const a of Tu) {
        const r = en(i, `/models/${encodeURIComponent(a)}`);
        try {
          const l = await vt(
            t,
            r,
            { method: "GET", headers: $s(s.authToken), signal: s.signal },
            s.timeoutMs
          );
          if (!l.ok) {
            is("local_gsvi", `GET /models/${a} failed`, {
              status: l.status
            }), l.close();
            continue;
          }
          const m = await l.json(), d = Re(m) && Re(m.models) ? m.models : m;
          if (!Re(d))
            continue;
          Object.entries(d).forEach(([g, y]) => {
            if (!g || !Re(y))
              return;
            const T = Object.keys(y).filter(Boolean).sort((C, P) => C.localeCompare(P)), O = {};
            T.forEach((C) => {
              const P = y[C];
              O[C] = Array.isArray(P) ? P.map((H) => String(H).trim()).filter(Boolean) : typeof P == "string" ? [P.trim()].filter(Boolean) : [];
            }), o.push({
              id: `${g}|${a}`,
              name: `${g} [${a}]`,
              source: "gsvi_model",
              language: T.join(","),
              languages: T,
              emotionsByLanguage: O
            });
          });
        } catch (l) {
          if (l instanceof k && l.code === "cancelled")
            throw l;
          is("local_gsvi", `GET /models/${a} failed`);
        }
      }
      if (o.length === 0)
        throw new k(
          "未在 /models/{v2|v3|v4|v2Pro} 中解析到模型映射，请检查接口返回结构",
          "missing_audio"
        );
      return o.sort((a, r) => a.name.localeCompare(r.name));
    },
    async synthesize(s) {
      if (s.engine !== "local_gsvi")
        throw new k("Local-GSVI 适配器收到了错误的引擎请求", "config");
      Au(s);
      const i = Su(s), o = {
        "Content-Type": "application/json",
        ...$s(s.authToken)
      };
      ys("local_gsvi", "synthesize", {
        url: i.url,
        model: i.modelName,
        version: i.version,
        text: s.text
      });
      const a = await vt(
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
      if (!a.ok)
        throw new k(
          `Local-GSVI 请求失败：HTTP ${a.status}`,
          "http",
          a.status
        );
      if ((a.headers.get("content-type")?.toLowerCase() ?? "").includes("application/json")) {
        const l = await a.json(), m = Mu(l);
        if (m)
          return new Blob([Uint8Array.from(Ru(m))], {
            type: s.format === "wav" ? "audio/wav" : "audio/mpeg"
          });
        const d = Cu(l);
        if (d)
          return await n(
            s.baseUrl.trim(),
            d,
            s.authToken ?? "",
            s.timeoutMs,
            s.signal
          );
        throw new k(
          `Local-GSVI 未返回可用音频：${Pu(l) || "JSON 响应中未找到音频"}`,
          "missing_audio"
        );
      }
      return await a.blob();
    }
  };
}
const Vu = {
  international: {
    tts: "https://api.minimaxi.com/v1/t2a_v2",
    voice: "https://api.minimaxi.com/v1/get_voice"
  },
  beijing: {
    tts: "https://api-bj.minimaxi.com/v1/t2a_v2",
    voice: "https://api-bj.minimaxi.com/v1/get_voice"
  }
}, ku = /* @__PURE__ */ new Set([408, 409, 429, 500, 502, 503, 504]), Lu = /* @__PURE__ */ new Set([1e3, 1001, 1002, 1039]), no = 2, Ou = "tavern_multi_tts_voice_catalog_v1", Gu = 1440 * 60 * 1e3;
function os(e) {
  return e.replace(/^Bearer\s+/i, "").trim();
}
function ti(e) {
  return e === "beijing" ? "beijing" : "international";
}
function so(e) {
  return Vu[ti(e)];
}
function Fr(e, t) {
  return `${Ou}:${e}:${t.trim()}`;
}
function Du(e) {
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
function io(e) {
  return `Bearer ${os(e)}`;
}
function $u(e) {
  const t = e.trim(), n = new Uint8Array(t.length / 2);
  for (let s = 0; s < t.length; s += 2)
    n[s / 2] = Number.parseInt(t.slice(s, s + 2), 16);
  return n;
}
function Fu(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function Uu(e) {
  const t = e.trim();
  return /^[0-9a-fA-F]+$/.test(t) && t.length % 2 === 0 ? $u(t) : Fu(t);
}
function ju(e, t) {
  const s = `${t ?? ""} ${e}`.toLowerCase(), i = s.includes("japanese") ? "Japanese" : s.includes("english") ? "English" : s.includes("chinese") ? "Chinese" : s.includes("korean") ? "Korean" : s.includes("french") ? "French" : s.includes("german") ? "German" : s.includes("spanish") ? "Spanish" : "Unknown", o = s.includes("female") || s.includes("女") || s.includes("lady") || s.includes("girl") ? "Female" : s.includes("male") || s.includes("男") || s.includes("man") || s.includes("boy") ? "Male" : "Unknown";
  return { language: i, gender: o };
}
function Bu(e, t) {
  const n = t.trim();
  if (!n)
    return null;
  try {
    const s = localStorage.getItem(Fr(e, n));
    if (!s)
      return null;
    const i = JSON.parse(s);
    return !i?.expires_at || Date.now() > i.expires_at ? null : i.items ?? null;
  } catch {
    return null;
  }
}
function Hu(e, t, n) {
  const s = t.trim();
  if (s)
    try {
      localStorage.setItem(
        Fr(e, s),
        JSON.stringify({
          expires_at: Date.now() + Gu,
          items: n
        })
      );
    } catch {
      is("minimax", "voice catalog cache write failed");
    }
}
function Ku(e) {
  const t = os(e.apiKey), n = e.groupId.trim(), s = e.voiceId.trim();
  if (!t || !n || !s)
    throw new k("MiniMax 引擎缺少必要配置：API Key / Group ID / Voice ID", "config");
  if (!e.text.trim())
    throw new k("MiniMax 合成文本为空", "config");
}
function zu(e) {
  return typeof e == "object" && e !== null;
}
function Wu(e, t) {
  return ku.has(e) || Lu.has(t);
}
function Ju(e) {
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
        const g = Bu(i, n.groupId);
        if (g && g.length > 0)
          return g;
      }
      const o = so(i).voice, a = await vt(
        t,
        o,
        {
          method: "POST",
          headers: {
            Authorization: io(s),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ voice_type: "all" }),
          signal: n.signal
        },
        n.timeoutMs
      ), l = await a.json();
      if (!a.ok || (l.base_resp?.status_code ?? 0) !== 0)
        throw new k(
          l.base_resp?.status_msg ?? a.statusText ?? "拉取音色列表失败",
          "http",
          a.status
        );
      const m = [], d = (g, y = []) => {
        y.forEach((T) => {
          const O = ju(T.voice_id, T.voice_name);
          m.push({
            id: T.voice_id,
            name: T.voice_name ?? T.voice_id,
            description: T.description,
            source: g,
            language: O.language,
            gender: O.gender
          });
        });
      };
      return d("system", l.system_voice ?? []), d("voice_cloning", l.voice_cloning ?? []), d("voice_generation", l.voice_generation ?? []), Hu(i, n.groupId, m), m;
    },
    async synthesize(n) {
      if (n.engine !== "minimax")
        throw new k("MiniMax 适配器收到了错误的引擎请求", "config");
      Ku(n);
      const s = Du(n), i = so(n.region).tts, o = {
        Authorization: io(n.apiKey),
        "Content-Type": "application/json"
      };
      ys("minimax", "synthesize", {
        model: s.model,
        voiceId: s.voice_setting.voice_id,
        region: ti(n.region),
        groupId: n.groupId.trim(),
        text: n.text
      });
      let a = null;
      for (let r = 0; r <= no; r += 1) {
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
        if (!zu(m))
          throw new k("MiniMax 响应结构无效", "invalid_json");
        const d = m;
        if (!l.ok || (d.base_resp?.status_code ?? 0) !== 0) {
          const T = d.base_resp?.status_code ?? l.status, O = d.base_resp?.status_msg ?? l.statusText ?? "unknown error";
          if (a = `MiniMax 请求失败：code=${T}, msg=${O}`, Wu(l.status, T) && r < no) {
            is("minimax", "retryable synthesize failure", {
              status: l.status,
              attempt: r
            }), await Qc(250 * (r + 1));
            continue;
          }
          throw new k(a, "http", l.status);
        }
        const g = d.data?.audio ?? d.data?.audio_file ?? d.audio_file;
        if (!g)
          throw new k("MiniMax 响应中未找到音频字段", "missing_audio");
        const y = Uu(g);
        return new Blob([Uint8Array.from(y)], { type: "audio/mpeg" });
      }
      throw new k(a ?? "MiniMax 请求失败：未知错误", "http");
    }
  };
}
function hn(e) {
  if (e === "minimax")
    return Ju();
  if (e === "local_gsvi")
    return Nu();
  if (e === "index_tts")
    return cu();
  if (e === "fish_audio")
    return xu();
  throw new k(`未知 TTS 引擎：${String(e)}`, "config");
}
const ni = "tavern_multi_tts_say_rule", Xu = 1, Yu = {
  system: 0,
  user: 1,
  assistant: 2
};
function Zu(e) {
  const t = e.ttsEngine === "index_tts" ? e.indexTtsCharacterMappings : e.ttsEngine === "local_gsvi" ? e.gsviCharacterMappings : e.ttsEngine === "fish_audio" ? e.fishAudioCharacterMappings : e.characterMappings, n = [];
  for (const s of t) {
    const i = s.characterName.trim();
    i && !n.includes(i) && n.push(i);
  }
  return n;
}
function Qu(e) {
  return e.ttsEngine === "index_tts" ? e.indexTtsInjectTemplate : e.ttsEngine === "fish_audio" ? e.fishAudioInjectTemplate : e.injectTemplate;
}
function qu(e) {
  const t = Zu(e).join("、") || "（未配置角色映射）";
  return Qu(e).replaceAll("${target_characters}", t).replaceAll("${mapped_characters}", t);
}
function Fs(e, t) {
  return !t.enabled || !t.injectEnabled ? (e.deleteExtensionPrompt(ni), { applied: !1 }) : (e.setExtensionPrompt(
    ni,
    qu(t),
    Xu,
    t.injectDepth,
    !1,
    Yu[t.injectRole]
  ), { applied: !0, depth: t.injectDepth, role: t.injectRole });
}
function ed(e) {
  e.deleteExtensionPrompt(ni);
}
const Ur = [
  "喜",
  "怒",
  "哀",
  "惧",
  "厌恶",
  "低落",
  "惊喜",
  "平静"
], oo = /<say\b([^>]*)>([\s\S]*?)<\/say>/gi, Fn = /([A-Za-z_]+)\s*=\s*(?:"([^"]*)"|“([^”]*)”)/gi, td = new Set(Ur);
function nd(e) {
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
function sd(e) {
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
    const a = o.indexOf(":");
    if (a <= 0 || a !== o.lastIndexOf(":")) {
      dn("separator");
      return;
    }
    const r = o.slice(0, a).trim(), l = o.slice(a + 1).trim();
    if (!td.has(r) || r in i) {
      dn("name");
      return;
    }
    const m = Number(l);
    if (!Number.isFinite(m) || m <= 0 || m > 1) {
      dn("value");
      return;
    }
    i[r] = m;
  }
  return i;
}
function id(e) {
  return e ? Ur.filter((t) => e[t] !== void 0).map((t) => `${t}:${e[t]}`).join(",") : "";
}
function od(e) {
  const t = new RegExp(oo.source, oo.flags), n = [];
  let s, i = 0;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s[2].trim();
    if (!o)
      continue;
    const a = nd(s[1] ?? "");
    if (!a)
      continue;
    const r = a.char?.trim(), l = sd(a.emo);
    n.push({
      index: i,
      text: o,
      ...r ? { char: r } : {},
      ...l ? { emotion: l } : {}
    }), i += 1;
  }
  return n;
}
const rd = /* @__PURE__ */ new Set([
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
]), jr = /\(([a-z-]+)\)/gi, ad = /\([a-z-]+\)/gi, ld = /\[([A-Za-z][A-Za-z\s,'".!?-]{0,39})\]/g;
function Pn(e) {
  return e.replace(/\s{2,}/g, " ").trim();
}
function cd(e) {
  return Pn(
    e.replace(jr, (t, n) => {
      const s = String(n).toLowerCase();
      return rd.has(s) ? `(${s})` : "";
    })
  );
}
function ud(e, t = "minimax") {
  return Pn(t === "fish_audio" ? e.replace(ld, "") : e.replace(jr, ""));
}
function dd(e) {
  return Pn(e.replace(ad, ""));
}
function fd(e, t) {
  if (t === "fish_audio")
    return Pn(e);
  const n = cd(e);
  return t === "local_gsvi" || t === "index_tts" ? dd(n) : n;
}
function ro(e) {
  return e.job.engine === "index_tts" || e.job.engine === "local_gsvi";
}
function pd(e) {
  const t = [], n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function i(d) {
    const g = t.indexOf(d);
    g >= 0 && t.splice(g, 1), d.cache_key && s.get(d.cache_key) === d && s.delete(d.cache_key);
  }
  async function o(d, g) {
    n.add(d);
    try {
      const y = await d.job.run(g, d.controller.signal, () => {
        const T = s.get(g);
        return d.job.force && T && (T.skipWrite = !0), !d.skipWrite;
      });
      d.waiters.forEach((T) => T.resolve(y));
    } catch (y) {
      d.waiters.forEach((T) => T.reject(y));
    } finally {
      n.delete(d), i(d), a();
    }
  }
  function a() {
    for (; t.length && n.size < e(); ) {
      const d = t[0];
      if (!d.cache_key || n.size && (ro(d) || [...n].some(ro))) return;
      t.shift(), o(d, d.cache_key);
    }
  }
  function r(d = () => !0) {
    for (const g of [...t, ...n]) {
      for (const y of g.waiters)
        d(y.scope) && (g.waiters.delete(y), y.resolve({ cancelled: !0 }));
      g.waiters.size || (i(g), g.controller.abort());
    }
    queueMicrotask(a);
  }
  async function l(d, g) {
    try {
      const { cache_key: y, cached: T } = await d.job.lookup(d.controller.signal);
      if (d.controller.signal.aborted) return;
      const O = !d.job.force && s.get(y);
      if (T)
        g.resolve({ blob: T });
      else if (O) {
        O.waiters.add(g);
        const C = t.indexOf(d), P = t.indexOf(O);
        P > C && (t.splice(P, 1), t.splice(C, 0, O));
      } else
        d.cache_key = y, d.job.force || s.set(y, d);
    } catch (y) {
      g.reject(y);
    } finally {
      d.cache_key || i(d), a();
    }
  }
  function m(d) {
    return d.force && r((g) => !!(g.force && g.segment_key === d.segment_key)), new Promise((g, y) => {
      const T = { scope: d, resolve: g, reject: y }, O = { job: d, controller: new AbortController(), waiters: /* @__PURE__ */ new Set([T]) };
      d.background ? t.push(O) : t.unshift(O), l(O, T);
    });
  }
  return { enqueue: m, cancel: r };
}
const Rn = "data-tavern-multi-tts-rendered", Ei = "data-tavern-multi-tts-swipe", bs = "tavern-multi-tts-segment", rs = "tavern-multi-tts-fallback-list";
function si(e, t, n) {
  return `${e}:${t}:${n}`;
}
function ao(e) {
  const t = e.split(":");
  if (t.length !== 3)
    return null;
  const n = Number(t[0]), s = Number(t[1]), i = Number(t[2]);
  return [n, s, i].every(Number.isFinite) ? { message_id: n, swipe_id: s, index: i } : null;
}
function Un(e) {
  return document.querySelector(`#chat .mes[mesid="${e}"]`);
}
function md(e) {
  return e.querySelector(".mes_text");
}
function Br(e, t) {
  const n = e.getAttribute(Rn) === "true", s = e.querySelector(`.${bs}`) !== null;
  return !n || !s ? !1 : t === void 0 ? !0 : e.getAttribute(Ei) === String(t);
}
function Wt(e = document) {
  e.querySelectorAll(`.${bs}`).forEach((t) => {
    const n = t.querySelector(".tavern-multi-tts-text")?.textContent ?? "";
    t.replaceWith(document.createTextNode(n));
  }), e.querySelectorAll(`.${rs}`).forEach((t) => t.remove()), e.querySelectorAll(`[${Rn}]`).forEach((t) => {
    t.removeAttribute(Rn), t.removeAttribute(Ei);
  });
}
function ct(e, t, n) {
  e.classList.remove("is-loading", "is-ready", "is-playing", "is-error"), t !== "idle" && e.classList.add(`is-${t}`);
  const s = e.querySelector(".tavern-multi-tts-indicator"), i = t === "error" ? n || "语音生成或播放失败，点击重试" : t === "loading" ? "正在生成语音" : t === "playing" ? "暂停播放" : "播放这句语音";
  e.title = i, e.setAttribute("aria-label", i), s && (s.title = i, s.setAttribute("aria-label", i), s.textContent = t === "loading" ? "⏳" : t === "playing" ? "⏸" : t === "error" ? "⚠" : "▶");
}
function lo(e) {
  return e.replace(/\s+/g, "").trim();
}
function hd(e, t, n, s) {
  const i = e.splitText(t);
  i.splitText(n), i.replaceWith(s);
}
const gd = /^(?:\[[A-Za-z][A-Za-z\s,'".!?-]{0,39}\]|\([a-z-]+\))\s*/i, _d = /\s*(?:\[[A-Za-z][A-Za-z\s,'".!?-]{0,39}\]|\([a-z-]+\))$/i;
function vd(e, t) {
  const n = e.trim(), s = t.trim();
  if (!n || !s || n === s)
    return { leading: [], inner: n, trailing: [] };
  let i = n;
  const o = [];
  for (; ; ) {
    const r = i.match(gd);
    if (!r || s.startsWith(r[0].trim()))
      break;
    o.push(r[0].trim()), i = i.slice(r[0].length);
  }
  const a = [];
  for (; ; ) {
    const r = i.match(_d);
    if (!r || s.endsWith(r[0].trim()))
      break;
    a.unshift(r[0].trim()), i = i.slice(0, i.length - r[0].length);
  }
  return { leading: o, inner: i.trim(), trailing: a };
}
function ii(e, t) {
  if (!e || e.nodeType !== Node.TEXT_NODE || t?.contains(e))
    return !1;
  const n = e.parentElement;
  return !!(n && !n.closest(`.${bs}`) && !n.closest(`.${rs}`) && !n.closest(".mes_buttons"));
}
function co(e, t, n, s) {
  if (n.length > 0) {
    const i = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
    );
    i.currentNode = t;
    let o = n.length - 1, a = i.previousNode();
    for (; a && o >= 0; ) {
      if (ii(a, t)) {
        let r = a.nodeValue ?? "";
        if (r.trim()) {
          for (; o >= 0; ) {
            const l = n[o], m = r.trimEnd();
            if (!m.endsWith(l))
              break;
            r = m.slice(0, m.length - l.length), o -= 1;
          }
          if (a.nodeValue = r, r.trim())
            break;
        }
      }
      a = i.previousNode();
    }
  }
  if (s.length > 0) {
    const i = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
    );
    i.currentNode = t;
    let o = 0, a = i.nextNode();
    for (; a && o < s.length; ) {
      if (ii(a, t)) {
        let r = a.nodeValue ?? "";
        if (r.trim()) {
          for (; o < s.length; ) {
            const l = s[o], m = r.trimStart();
            if (!m.startsWith(l))
              break;
            r = m.slice(l.length), o += 1;
          }
          if (a.nodeValue = r, r.trim())
            break;
        }
      }
      a = i.nextNode();
    }
  }
}
function yd(e, t, n, s) {
  const { leading: i, inner: o, trailing: a } = vd(t, n), r = t.trim(), l = [...new Set([r, o, n.trim()].filter(Boolean))], m = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let d = m.nextNode();
  for (; d; ) {
    if (ii(d)) {
      const g = d.nodeValue ?? "";
      for (const y of l) {
        const T = g.indexOf(y);
        if (T >= 0)
          return hd(d, T, y.length, s), y !== r && co(e, s, i, a), !0;
        if (lo(g) === lo(y))
          return d.replaceWith(s), y !== r && co(e, s, i, a), !0;
      }
    }
    d = m.nextNode();
  }
  return !1;
}
const bd = '<path d="M12 3v11m0 0 4-4m-4 4-4-4M5 21h14" />', xd = '<path d="M20 11a8 8 0 0 0-14.9-3.8L3 10m0 0V4m0 6h6M4 13a8 8 0 0 0 14.9 3.8L21 14m0 0v6m0-6h-6" />';
function uo(e, t) {
  const n = document.createElement("button");
  return n.type = "button", n.className = "tavern-multi-tts-action", n.setAttribute("aria-label", e), n.title = e, n.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${t}</svg>`, n;
}
function Td(e, t, n, s, i, o, a) {
  const r = si(e, t, n.index), l = document.createElement("span");
  l.className = bs, l.dataset.tavernMultiTtsKey = r;
  const m = document.createElement("span");
  m.className = "tavern-multi-tts-text", m.textContent = s;
  const d = document.createElement("span");
  d.className = "tavern-multi-tts-indicator";
  const g = document.createElement("span");
  g.className = "tavern-multi-tts-actions";
  const y = uo("下载这句语音", bd), T = uo("重新生成这句语音", xd);
  g.append(y, T), l.append(m, d, g), ct(l, "idle");
  let O = a.get(r) ?? null;
  const C = async (S = {}) => {
    ct(l, "loading");
    try {
      const K = await o.ensureAudio(n, s, i, S);
      return K.cancelled ? null : K.blob ? (ct(l, "ready"), K.blob) : (ct(l, "error", K.errorMessage), null);
    } catch {
      return ct(l, "error"), null;
    }
  }, P = () => {
    O?.stop(), O = null, a.delete(r);
  }, H = async () => {
    const S = await C();
    S && (P(), O = Tr(
      S,
      () => ct(l, "playing"),
      () => {
        O = null, a.delete(r), ct(l, "ready");
      },
      () => {
        O = null, a.delete(r), ct(l, "error");
      },
      () => ct(l, "ready")
    ), a.set(r, O));
  }, J = async () => {
    P(), await C({ force: !0 });
  }, z = async () => {
    if (!O) {
      await H();
      return;
    }
    const S = O.getState();
    if (S === "playing") {
      O.pause();
      return;
    }
    if (S === "paused")
      try {
        await O.resume();
      } catch {
      }
  };
  return l.addEventListener("click", (S) => {
    const K = S.target;
    if (K?.closest(".tavern-multi-tts-indicator")) {
      z();
      return;
    }
    K?.closest(".tavern-multi-tts-action") || H();
  }), y.addEventListener("click", (S) => {
    S.preventDefault(), S.stopPropagation(), (async () => {
      const K = await C();
      K && o.downloadAudio(K, e, n.index);
    })();
  }), T.addEventListener("click", (S) => {
    S.preventDefault(), S.stopPropagation(), J();
  }), l;
}
function Ed(e, t, n, s, i, o = 0) {
  if (Br(e, o))
    return 0;
  e.getAttribute(Rn) === "true" && Wt(e);
  const a = md(e) ?? e, r = [];
  let l = 0;
  for (const m of n) {
    if (!m.displayText || !m.ttsText)
      continue;
    const d = Td(
      t,
      o,
      m,
      m.displayText,
      m.ttsText,
      s,
      i
    );
    yd(a, m.text, m.displayText, d) ? l += 1 : r.push(d);
  }
  if (a.querySelectorAll(`.${rs}`).forEach((m) => m.remove()), r.length > 0) {
    const m = document.createElement("div");
    m.className = rs, r.forEach((d) => m.append(d, document.createTextNode(" "))), a.append(m), l += r.length;
  }
  return l > 0 && (e.setAttribute(Rn, "true"), e.setAttribute(Ei, String(o))), l;
}
function Pt(e, t) {
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const s = e[n];
    if (s && t(s))
      return s;
  }
}
function Hr(e, t) {
  return e.characterName.trim() === t && !!e.minimaxVoiceId.trim();
}
function Kr(e, t) {
  return e.characterName.trim() === t && !!e.gsviVoiceId.trim() && !!e.gsviLanguage.trim() && !!e.gsviEmotion.trim();
}
function zr(e, t) {
  return e.characterName.trim() === t && !!e.indexTtsVoiceId.trim() && !!e.indexTtsLanguage;
}
function Wr(e, t) {
  return e.characterName.trim() === t && !!e.fishAudioReferenceId.trim();
}
function Jr(e, t) {
  const n = t?.trim() ?? "";
  return n ? e.ttsEngine === "index_tts" ? !!Pt(
    e.indexTtsCharacterMappings,
    (s) => zr(s, n)
  ) : e.ttsEngine === "fish_audio" ? !!Pt(
    e.fishAudioCharacterMappings,
    (s) => Wr(s, n)
  ) : e.ttsEngine === "local_gsvi" ? !!Pt(
    e.gsviCharacterMappings,
    (s) => Kr(s, n)
  ) : e.ttsEngine === "minimax" ? !!Pt(e.characterMappings, (s) => Hr(s, n)) : !1 : !0;
}
function Xr(e, t) {
  const n = t?.trim() ?? "";
  if (e.ttsEngine === "index_tts") {
    const i = Pt(
      e.indexTtsCharacterMappings,
      (o) => zr(o, n)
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
        (o) => Wr(o, n)
      )?.fishAudioReferenceId.trim() || e.fishAudioReferenceId.trim()
    };
  if (e.ttsEngine === "local_gsvi") {
    const i = Pt(
      e.gsviCharacterMappings,
      (o) => Kr(o, n)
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
      (i) => Hr(i, n)
    )?.minimaxVoiceId?.trim() || e.voiceId.trim() || e.voiceCatalogSelectedId.trim()
  };
}
function Yr(e, t, n, s) {
  if (!Jr(e, n))
    return null;
  const i = Xr(e, n);
  if (e.ttsEngine === "index_tts" && i.engine === "index_tts") {
    if (!e.indexTtsBaseUrl.trim() || !i.indexTtsVoiceId || !i.indexTtsLanguage)
      return null;
    const a = {
      engine: "index_tts",
      text: t,
      baseUrl: e.indexTtsBaseUrl,
      voiceId: i.indexTtsVoiceId,
      language: i.indexTtsLanguage,
      durationFactor: e.indexTtsDurationFactor,
      emoWeight: e.indexTtsEmoWeight,
      timeoutMs: e.requestTimeoutMs
    };
    return s && Object.keys(s).length > 0 && (a.emotion = s), a;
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
function wd(e, t, n, s) {
  const i = Xr(e, n);
  return e.ttsEngine === "index_tts" ? {
    text: t,
    engine: "index_tts",
    indexTts: {
      origin: eo(e.indexTtsBaseUrl),
      model: Lr,
      voiceId: i.indexTtsVoiceId ?? "",
      language: i.indexTtsLanguage ?? e.indexTtsLanguage,
      format: "wav",
      durationFactor: e.indexTtsDurationFactor,
      emoWeight: e.indexTtsEmoWeight,
      emotion: id(s)
    }
  } : e.ttsEngine === "fish_audio" ? {
    text: t,
    engine: "fish_audio",
    fishAudio: {
      origin: Gr,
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
      origin: eo(e.localGsviBaseUrl),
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
const fo = 15;
function Sd(e) {
  const t = /* @__PURE__ */ new Map(), n = pd(() => r().maxConcurrency), s = /* @__PURE__ */ new Set(), i = [];
  let o = !1, a = !1;
  function r() {
    return e.getSettings();
  }
  function l() {
    a || !document.querySelector(".minimax-tts-segment") || (a = !0, e.warn?.("检测到旧酒馆助手 Multi-TTS 仍在装饰消息。请只启用其中一个，避免重复生成。"));
  }
  function m(F, B) {
    const Z = window.setTimeout(() => {
      s.delete(Z), F();
    }, B);
    s.add(Z);
  }
  async function d(F, B, Z, se, de, Ke, Oe = {}) {
    try {
      const ye = r(), Ee = Yr(ye, se, de, Ke);
      if (!Ee)
        return { blob: null, errorMessage: "无法合成：请检查引擎必填配置和角色音色映射" };
      const Ge = wd(ye, se, de, Ke);
      return await n.enqueue({
        message_id: B,
        swipe_id: Z,
        segment_key: F,
        engine: Ee.engine,
        ...Oe,
        async lookup(xe) {
          const q = await hc(Ge), De = Oe.force || xe.aborted ? null : await xc(q);
          return { cache_key: q, cached: De };
        },
        async run(xe, q, De) {
          const ce = await hn(Ee.engine).synthesize({ ...Ee, signal: q });
          if (q.aborted) return { cancelled: !0 };
          if (!De()) return { blob: ce };
          try {
            await Tc(xe, ce);
          } catch {
            console.warn(`${Ae} 写入语音缓存失败，本次音频仍可使用`);
          }
          return { blob: ce };
        }
      });
    } catch (ye) {
      return kr(ye) ? ye.code === "cancelled" ? { cancelled: !0 } : { blob: null, errorMessage: ye.message } : { blob: null, errorMessage: "语音合成失败，请检查服务连接后重试" };
    }
  }
  function g(F, B) {
    if (typeof F.swipe_id == "number" && Number.isFinite(F.swipe_id))
      return F.swipe_id;
    const Z = Number(B?.getAttribute("swipeid"));
    return Number.isFinite(Z) ? Z : 0;
  }
  function y(F, B) {
    for (const [Z, se] of t) {
      const de = ao(Z);
      de && de.message_id === F && de.swipe_id !== B && (se.stop(), t.delete(Z));
    }
  }
  function T(F) {
    for (const [B, Z] of t) {
      const se = ao(B);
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
    n.cancel((se) => se.message_id === F && se.swipe_id !== B), y(F, B);
    const Z = e.findMessageElement(F) ?? Un(F);
    Z && Wt(Z);
  }
  function P(F, B = {}) {
    const Z = B.attempt ?? 0, se = r();
    if (!se.enabled)
      return;
    const de = e.getChatMessage(F);
    if (!de || de.is_user || de.is_system)
      return;
    const Ke = typeof de.mes == "string" ? de.mes : "", Oe = od(Ke).filter(
      (q) => Jr(se, q.char)
    ), ye = e.findMessageElement(F) ?? Un(F);
    if (Oe.length === 0) {
      ye && Wt(ye);
      return;
    }
    if (!ye) {
      Z < fo && m(() => P(F, { ...B, attempt: Z + 1 }), 120);
      return;
    }
    const Ee = g(de, ye);
    if (!O(de, ye, Ee)) {
      Z < fo && m(() => P(F, { ...B, attempt: Z + 1 }), 120);
      return;
    }
    if (Br(ye, Ee))
      return;
    ye.getAttribute("data-tavern-multi-tts-rendered") === "true" && Wt(ye), y(F, Ee), l();
    const Ge = Oe.map((q) => ({
      ...q,
      displayText: ud(q.text, se.ttsEngine),
      ttsText: fd(q.text, se.ttsEngine)
    })), xe = (q) => B.skipPrefetch ? !1 : se.prefetchMode === "auto_all" ? !0 : se.prefetchMode === "auto_first_n" ? q < se.prefetchFirstCount : !1;
    Ed(
      ye,
      F,
      Ge,
      {
        ensureAudio: async (q, De, ae, ce) => {
          const ze = si(F, Ee, q.index);
          return await d(
            ze,
            F,
            Ee,
            ae,
            q.char,
            q.emotion,
            ce
          );
        },
        downloadAudio(q, De, ae) {
          const ce = q.type.toLowerCase().includes("wav") ? "wav" : "mp3";
          Sc(q, wc(De, ae, ce));
        }
      },
      t,
      Ee
    ), Ge.forEach((q, De) => {
      xe(De) && q.ttsText && d(
        si(F, Ee, q.index),
        F,
        Ee,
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
    Z && Wt(Z), T(B), m(() => P(B), 0);
  }
  function z(...F) {
    const B = Number(F[0]);
    if (!Number.isFinite(B))
      return;
    const Z = e.findMessageElement(B) ?? Un(B), se = e.getChatMessage(B), de = se ? g(se, Z) : 0;
    C(B, de), m(() => P(B, { skipPrefetch: !0 }), 0);
  }
  function S(F = {}) {
    document.querySelectorAll("#chat .mes[mesid]").forEach((B) => {
      const Z = Number(B.getAttribute("mesid"));
      Number.isFinite(Z) && P(Z, F);
    });
  }
  function K(F, B) {
    e.eventSource.on(F, B), i.push(() => e.eventSource.removeListener(F, B));
  }
  function ne() {
    o || (o = !0, Fs(e, r()), K(e.eventNames.messageReceived, H), K(e.eventNames.messageRendered, H), K(e.eventNames.messageUpdated, J), K(e.eventNames.messageSwiped, z), K(e.eventNames.moreMessagesLoaded, () => {
      S({ skipPrefetch: !0 });
    }), K(e.eventNames.chatChanged, () => {
      Ie(), Fs(e, r()), S({ skipPrefetch: !0 });
    }), S({ skipPrefetch: !0 }), console.info(`${Ae} chat runtime started`));
  }
  function Ne() {
    i.splice(0).forEach((F) => F()), Ie(), ed(e), o = !1, console.info(`${Ae} chat runtime stopped`);
  }
  function Ie() {
    s.forEach((F) => window.clearTimeout(F)), s.clear(), n.cancel(), t.forEach((F) => F.stop()), t.clear(), xr(), Wt(document);
  }
  function He() {
    Fs(e, r());
  }
  function Et() {
    Ie(), r().enabled && S({ skipPrefetch: !0 });
  }
  function wt() {
    He(), Et();
  }
  return { start: ne, stop: Ne, syncFromSettings: wt, syncInjection: He, refreshDecorations: Et, decorate: P };
}
function Mt(e) {
  return typeof e == "object" && e !== null;
}
function Ad(e) {
  if (Mt(e) && !(typeof e.on != "function" || typeof e.removeListener != "function"))
    return e;
}
function Id(e) {
  return !Mt(e) || typeof e.getContext != "function" ? null : e;
}
function Md(e) {
  if (!Mt(e))
    throw new Error("SillyTavern.getContext() 未返回对象");
  if (!Mt(e.extensionSettings))
    throw new Error("SillyTavern 上下文缺少 extensionSettings");
  if (typeof e.saveSettingsDebounced != "function")
    throw new Error("SillyTavern 上下文缺少 saveSettingsDebounced");
  const t = Ad(e.eventSource), n = Mt(e.eventTypes) ? e.eventTypes : Mt(e.event_types) ? e.event_types : void 0, s = n ? {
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
function Zr() {
  const e = Id(globalThis.SillyTavern);
  if (!e)
    throw new Error("SillyTavern.getContext() 不可用。请在 SillyTavern 中加载此扩展");
  return Md(e.getContext());
}
function Qr() {
  const e = Zr();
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
    findSettingsRoot: Jc,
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
function Cd(e) {
  return Mt(e) ? {
    mes: typeof e.mes == "string" ? e.mes : void 0,
    is_user: typeof e.is_user == "boolean" ? e.is_user : void 0,
    is_system: typeof e.is_system == "boolean" ? e.is_system : void 0,
    swipe_id: typeof e.swipe_id == "number" ? e.swipe_id : void 0
  } : null;
}
function Pd(e) {
  const t = Zr();
  if (!t.eventSource)
    throw new Error("SillyTavern eventSource 不可用，无法监听消息事件");
  const n = t.eventSource;
  return {
    getSettings: e,
    getChatMessage(s) {
      return Array.isArray(t.chat) ? Cd(t.chat[s]) : null;
    },
    findMessageElement(s) {
      return document.querySelector(`#chat .mes[mesid="${s}"]`);
    },
    setExtensionPrompt(s, i, o, a, r, l) {
      if (!t.setExtensionPrompt)
        throw new Error("SillyTavern.setExtensionPrompt 不可用，无法注入提示词");
      t.setExtensionPrompt(s, i, o, a, r, l);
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
function Rd(e) {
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
  })), a = o.findIndex((l) => l.name === i);
  if (a >= 0 && !s)
    return { error: `存档「${i}」已存在` };
  const r = { name: i, mappings: [...n] };
  return a >= 0 ? (o[a] = r, { presets: o, message: `已更新存档：${i}` }) : (o.push(r), { presets: o, message: `已保存存档：${i}` });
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
const Nd = {
  ja: "おはようございます。これは Tavern Multi-TTS のテスト音声です。",
  zh: "你好，这是 Tavern Multi-TTS 的测试语音。",
  en: "Hello, this is a Tavern Multi-TTS test voice."
}, Vd = {
  ja: "こんにちは、これは GSVI の音声参照用サンプルです。",
  zh: "你好，这是一段 GSVI 的语音参考音频。",
  en: "Hello, this is a GSVI reference voice sample."
}, kd = {
  ja: "こんにちは、これは IndexTTS のテスト音声です。",
  zh: "你好，这是 IndexTTS 的测试语音。",
  en: "Hello, this is an IndexTTS test voice."
}, Ld = {
  ja: "こんにちは、これは Fish Audio のテスト音声です。",
  zh: "你好，这是 Fish Audio 的测试语音。",
  en: "Hello, this is a Fish Audio test voice."
}, Od = [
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
], Gd = [
  "不切",
  "凑四句一切",
  "凑50字一切",
  "按中文句号。切",
  "按英文句号.切",
  "按标点符号切"
];
function Dd(e, t) {
  return e === "local_gsvi" ? Vd[t] : e === "index_tts" ? kd[t] : e === "fish_audio" ? Ld[t] : Nd[t];
}
function $d() {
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
    filter: $d()
  };
}
function po() {
  return {
    minimax: zn(),
    local_gsvi: zn(),
    index_tts: zn(),
    fish_audio: zn()
  };
}
function Fd(e, t) {
  return t === "minimax" ? e.minimax : t === "local_gsvi" ? e.local_gsvi : t === "index_tts" ? e.index_tts : e.fish_audio;
}
function mo(e, t, n) {
  const s = Fd(e, t);
  return s.voices = [...n], e;
}
function Ud(e) {
  return [
    ...new Set(e.map((t) => t.language).filter((t) => !!t))
  ].sort();
}
function jd(e, t) {
  const n = t.search.trim().toLowerCase();
  return e.filter((s) => t.language !== "all" && s.language !== t.language || t.gender !== "all" && s.gender !== t.gender || t.source !== "all" && s.source !== t.source ? !1 : n ? [s.id, s.name, ...s.description ?? []].join(" ").toLowerCase().includes(n) : !0);
}
function ho(e) {
  const t = [e.language, e.gender, e.source].filter(Boolean);
  return t.length > 0 ? `${e.name} (${t.join(" / ")})` : e.name;
}
function go(e) {
  return e?.languages ?? [];
}
function _o(e, t) {
  const n = t.trim();
  return !e || !n ? [] : e.emotionsByLanguage?.[n] ?? [];
}
function vo(e) {
  return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(2)} MB`;
}
const Bd = ["data-color-scheme"], Hd = { class: "inline-drawer" }, Kd = { class: "inline-drawer-toggle inline-drawer-header" }, zd = { class: "inline-drawer-content" }, Wd = { class: "mtts-card" }, Jd = { class: "mtts-card-head" }, Xd = { class: "mtts-title" }, Yd = { class: "mtts-version" }, Zd = ["title"], Qd = { class: "mtts-enable" }, qd = {
  class: "mtts-tabs",
  role: "tablist",
  "aria-label": "TTS 引擎"
}, ef = ["aria-selected"], tf = ["aria-selected"], nf = ["aria-selected"], sf = ["aria-selected"], of = {
  class: "mtts-section",
  "aria-labelledby": "mtts-service-title"
}, rf = { class: "mtts-field" }, af = { class: "mtts-secret-row" }, lf = ["type"], cf = ["aria-label"], uf = { class: "mtts-grid" }, df = { class: "mtts-field" }, ff = { class: "mtts-field" }, pf = { class: "mtts-field" }, mf = { class: "mtts-actions" }, hf = ["disabled"], gf = ["disabled"], _f = {
  key: 0,
  class: "mtts-fold"
}, vf = { class: "mtts-fold-body" }, yf = { class: "mtts-grid" }, bf = { class: "mtts-field" }, xf = { class: "mtts-field" }, Tf = ["value"], Ef = { class: "mtts-field" }, wf = { class: "mtts-field" }, Sf = { class: "mtts-field" }, Af = ["value"], If = { value: "" }, Mf = ["value"], Cf = { class: "mtts-control-row" }, Pf = { class: "mtts-field" }, Rf = ["disabled"], Nf = { class: "mtts-grid" }, Vf = { class: "mtts-field" }, kf = { value: "" }, Lf = ["value"], Of = ["value"], Gf = { class: "mtts-field" }, Df = ["value"], $f = { class: "mtts-field" }, Ff = { class: "mtts-secret-row" }, Uf = ["type"], jf = ["aria-label"], Bf = { class: "mtts-field" }, Hf = ["value"], Kf = { class: "mtts-field" }, zf = { id: "fish-audio-voice-suggestions" }, Wf = ["value"], Jf = { class: "mtts-actions" }, Xf = ["disabled"], Yf = ["disabled"], Zf = { class: "mtts-control-row" }, Qf = { class: "mtts-field" }, qf = ["disabled"], ep = { class: "mtts-grid" }, tp = { class: "mtts-field" }, np = { value: "" }, sp = ["value"], ip = { class: "mtts-field" }, op = ["value"], rp = { class: "mtts-field" }, ap = ["value"], lp = { class: "mtts-actions" }, cp = { class: "mtts-field" }, up = ["disabled"], dp = {
  class: "mtts-section",
  "aria-labelledby": "mtts-mapping-title"
}, fp = { class: "mtts-section-head" }, pp = {
  id: "mtts-mapping-title",
  class: "mtts-section-title"
}, mp = { class: "mtts-count" }, hp = {
  key: 0,
  class: "mtts-empty"
}, gp = { class: "mtts-field" }, _p = ["onUpdate:modelValue"], vp = { class: "mtts-field" }, yp = ["onUpdate:modelValue"], bp = {
  key: 0,
  class: "mtts-field"
}, xp = ["value", "onChange"], Tp = ["value"], Ep = { class: "mtts-mapping-actions" }, wp = ["disabled", "onClick"], Sp = ["onClick"], Ap = { class: "mtts-field" }, Ip = ["onUpdate:modelValue"], Mp = { class: "mtts-grid" }, Cp = { class: "mtts-field" }, Pp = ["onUpdate:modelValue"], Rp = { value: "" }, Np = ["value"], Vp = ["value"], kp = { class: "mtts-field" }, Lp = ["onUpdate:modelValue"], Op = ["value"], Gp = { class: "mtts-mapping-actions" }, Dp = ["disabled", "onClick"], $p = ["onClick"], Fp = { class: "mtts-field" }, Up = ["onUpdate:modelValue"], jp = { class: "mtts-field" }, Bp = ["onUpdate:modelValue"], Hp = { class: "mtts-mapping-actions" }, Kp = ["disabled", "onClick"], zp = ["onClick"], Wp = { class: "mtts-field" }, Jp = ["onUpdate:modelValue"], Xp = { class: "mtts-grid" }, Yp = { class: "mtts-field" }, Zp = ["onUpdate:modelValue"], Qp = { value: "" }, qp = ["value"], em = { class: "mtts-field" }, tm = ["onUpdate:modelValue"], nm = ["value"], sm = { class: "mtts-field" }, im = ["onUpdate:modelValue"], om = ["value"], rm = { class: "mtts-mapping-actions" }, am = ["disabled", "onClick"], lm = ["onClick"], cm = {
  key: 4,
  class: "mtts-hint"
}, um = { class: "mtts-fold" }, dm = { class: "mtts-fold-body" }, fm = { class: "mtts-field" }, pm = { class: "mtts-field" }, mm = ["value"], hm = { class: "mtts-actions" }, gm = ["disabled"], _m = ["disabled"], vm = { class: "mtts-fold" }, ym = { class: "mtts-fold-body" }, bm = { class: "mtts-enable" }, xm = { class: "mtts-field" }, Tm = { class: "mtts-label" }, Em = { class: "mtts-field" }, wm = { class: "mtts-field" }, Sm = { class: "mtts-fold" }, Am = { class: "mtts-fold-body" }, Im = { class: "mtts-field" }, Mm = {
  key: 0,
  class: "mtts-grid"
}, Cm = {
  key: 0,
  class: "mtts-field"
}, Pm = { class: "mtts-field" }, Rm = { class: "mtts-hint" }, Nm = { class: "mtts-actions" }, Vm = ["disabled"], km = ["disabled"], Lm = { class: "mtts-fold" }, Om = { class: "mtts-fold-body" }, Gm = { class: "mtts-field" }, Dm = ["value"], $m = { class: "mtts-field" }, Fm = { class: "mtts-label" }, Um = { class: "mtts-field" }, jm = { class: "mtts-label" }, Bm = { class: "mtts-field" }, Hm = { class: "mtts-label" }, Km = { class: "mtts-field" }, zm = { class: "mtts-secret-row" }, Wm = ["type"], Jm = ["aria-label"], Xm = { class: "mtts-grid" }, Ym = { class: "mtts-field" }, Zm = ["value"], Qm = { class: "mtts-field" }, qm = ["value"], eh = { class: "mtts-field" }, th = { class: "mtts-label" }, nh = { class: "mtts-field" }, sh = { class: "mtts-label" }, ih = { class: "mtts-field" }, oh = { class: "mtts-label" }, rh = { class: "mtts-field" }, ah = { class: "mtts-label" }, lh = { class: "mtts-field" }, ch = { class: "mtts-label" }, uh = /* @__PURE__ */ Xa({
  __name: "settings-panel",
  props: {
    displayName: {},
    version: {},
    settings: {},
    onSettingsChange: { type: Function }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ Jt(qt(t.settings)), s = /* @__PURE__ */ Jt({ apiKey: !1, fishAudioApiKey: !1, localGsviAuthToken: !1 }), i = { "s3-pro-free": "S3 Pro Free", "s3-pro": "S3 Pro", "drama-3": "Drama 3" }, o = /* @__PURE__ */ lt(""), a = /* @__PURE__ */ lt(!1), r = /* @__PURE__ */ lt(!1), l = /* @__PURE__ */ Jt(po()), m = /* @__PURE__ */ lt(""), d = /* @__PURE__ */ lt(""), g = /* @__PURE__ */ lt(0), y = /* @__PURE__ */ lt(0), T = /* @__PURE__ */ lt("saved"), O = /* @__PURE__ */ lt("light"), C = /* @__PURE__ */ Jt({
      minimax: { kind: "unchecked", detail: "" },
      local_gsvi: { kind: "unchecked", detail: "" },
      index_tts: { kind: "unchecked", detail: "" },
      fish_audio: { kind: "unchecked", detail: "" }
    });
    let P, H = !0, J = null;
    const z = ve(() => n.ttsEngine === "minimax"), S = ve(() => n.ttsEngine === "local_gsvi"), K = ve(() => n.ttsEngine === "index_tts"), ne = ve(() => n.ttsEngine === "fish_audio"), Ne = ve(() => l.minimax.voices), Ie = ve(() => l.local_gsvi.voices), He = ve(() => l.index_tts.voices), Et = ve(() => l.fish_audio.voices), wt = ve(
      () => jd(l.minimax.voices, l.minimax.filter)
    ), F = ve(() => Ud(l.minimax.voices)), B = ve(
      () => l.local_gsvi.voices.find((v) => v.id === n.localGsviModel)
    ), Z = ve(() => go(B.value)), se = ve(
      () => _o(B.value, n.localGsviLanguage)
    ), de = ve(() => K.value ? n.indexTtsCharacterMappings.length : ne.value ? n.fishAudioCharacterMappings.length : S.value ? n.gsviCharacterMappings.length : n.characterMappings.length), Ke = ve(() => K.value ? jn(n.indexTtsCharacterMappingPresets) : ne.value ? jn(n.fishAudioCharacterMappingPresets) : S.value ? jn(n.gsviCharacterMappingPresets) : jn(n.characterMappingPresets)), Oe = ve(
      () => Rd(
        (K.value ? n.indexTtsCharacterMappings : S.value ? n.gsviCharacterMappings : ne.value ? n.fishAudioCharacterMappings : n.characterMappings).map((v) => v.characterName)
      )
    ), ye = ve(() => z.value ? "试听默认音色（消耗额度）" : S.value ? "试听默认模型" : ne.value ? "试听默认音色（消耗额度）" : "试听默认音色"), Ee = ve(() => vo(y.value)), Ge = ve(() => K.value ? "IndexTTS" : S.value ? "GSVI" : ne.value ? "Fish Audio" : "MiniMax"), xe = ve(() => C[n.ttsEngine]), q = ve(() => {
      const v = xe.value;
      return v.kind === "connecting" ? "正在连接" : v.kind === "online" ? v.detail ? `${Ge.value} 在线 · ${v.detail}` : `${Ge.value} 在线` : v.kind === "offline" ? v.detail ? `服务离线 · ${v.detail}` : "服务离线" : "尚未检查";
    }), De = ve(() => T.value === "saving" ? "正在保存…" : T.value === "error" ? "保存失败，请重试" : "✓ 所有修改已自动保存");
    Ka(
      n,
      () => {
        try {
          if (t.onSettingsChange(qt(n)), H) {
            H = !1, T.value = "saved";
            return;
          }
          T.value = "saving", window.clearTimeout(P), P = window.setTimeout(() => {
            T.value = "saved";
          }, 180);
        } catch {
          T.value = "error";
        }
      },
      { deep: !0 }
    );
    function ae(v, c = !1) {
      o.value = v, a.value = c;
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
      O.value = St();
    }
    function St() {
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
      if (kr(v)) {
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
    function w() {
      return n.fishAudioCharacterMappings.map((v) => ({
        characterName: v.characterName.trim(),
        fishAudioReferenceId: v.fishAudioReferenceId.trim()
      })).filter((v) => v.characterName && v.fishAudioReferenceId);
    }
    function E() {
      return n.ttsEngine === "minimax" ? "请先填写 API Key" : n.ttsEngine === "local_gsvi" ? "请先填写 Local-GSVI 服务地址" : n.ttsEngine === "fish_audio" ? "请先填写 Fish Audio API Key" : "请先填写 IndexTTS 服务地址";
    }
    function b(v) {
      return n.ttsEngine === "local_gsvi" ? `已加载 ${v} 个模型` : n.ttsEngine === "fish_audio" ? `已加载 ${v} 个音色模型` : `已加载 ${v} 个音色`;
    }
    async function M(v, c, f) {
      if (!r.value) {
        r.value = !0, c && ae(c);
        try {
          await v();
        } catch (Q) {
          kn(Q, f);
        } finally {
          r.value = !1;
        }
      }
    }
    async function I(v = !1) {
      await M(
        async () => {
          ce("connecting");
          const c = Us(n);
          if (!c) {
            const Q = E();
            ce("offline", Q), ae(Q, !0);
            return;
          }
          c.engine === "minimax" && (c.forceRefresh = v);
          const f = n.ttsEngine;
          try {
            const Q = await hn(f).listVoices(c);
            mo(l, f, Q);
            const L = b(Q.length);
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
    function x() {
      if (z.value) {
        n.characterMappings.push({ characterName: "", minimaxVoiceId: "" });
        return;
      }
      if (S.value) {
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
    function G(v) {
      if (z.value) {
        n.characterMappings.splice(v, 1);
        return;
      }
      if (S.value) {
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
      const f = z.value ? Bn(n.characterMappingPresets, v, p(), c) : S.value ? Bn(n.gsviCharacterMappingPresets, v, h(), c) : ne.value ? Bn(
        n.fishAudioCharacterMappingPresets,
        v,
        w(),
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
      z.value ? n.characterMappingPresets = f.presets : S.value ? n.gsviCharacterMappingPresets = f.presets : ne.value ? n.fishAudioCharacterMappingPresets = f.presets : n.indexTtsCharacterMappingPresets = f.presets, d.value = v.trim(), ae(rt(f.message));
    }
    function D() {
      const v = z.value ? Hn(n.characterMappingPresets, d.value) : S.value ? Hn(n.gsviCharacterMappingPresets, d.value) : ne.value ? Hn(n.fishAudioCharacterMappingPresets, d.value) : Hn(n.indexTtsCharacterMappingPresets, d.value);
      if ("error" in v) {
        ae(rt(v.error), !0);
        return;
      }
      (z.value ? p().length > 0 : S.value ? h().length > 0 : ne.value ? w().length > 0 : _().length > 0) && !window.confirm("载入方案会覆盖当前映射，确定继续吗？") || (z.value ? n.characterMappings = v.mappings : S.value ? n.gsviCharacterMappings = v.mappings : ne.value ? n.fishAudioCharacterMappings = v.mappings : n.indexTtsCharacterMappings = v.mappings, ae(`已载入方案：${d.value}`));
    }
    function j() {
      if (!window.confirm(`确定删除方案「${d.value}」吗？`))
        return;
      const v = z.value ? Kn(n.characterMappingPresets, d.value) : S.value ? Kn(n.gsviCharacterMappingPresets, d.value) : ne.value ? Kn(n.fishAudioCharacterMappingPresets, d.value) : Kn(n.indexTtsCharacterMappingPresets, d.value);
      if ("error" in v) {
        ae(rt(v.error), !0);
        return;
      }
      z.value ? n.characterMappingPresets = v.presets : S.value ? n.gsviCharacterMappingPresets = v.presets : ne.value ? n.fishAudioCharacterMappingPresets = v.presets : n.indexTtsCharacterMappingPresets = v.presets, d.value = "", ae(rt(v.message));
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
              mo(l, "index_tts", Q);
              const L = b(Q.length);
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
          const c = Dd(n.ttsEngine, n.testLanguage), f = Yr(n, c, v);
          if (!f) {
            ae(
              v ? `角色「${v}」未完整映射，无法测试` : "请先补全当前引擎的默认音色/模型后再测试",
              !0
            );
            return;
          }
          const Q = await hn(n.ttsEngine).synthesize(f);
          Tr(Q), ae(v ? `正在试听「${v}」` : "正在试听默认音色");
        },
        "正在合成测试语音…",
        "测试语音失败"
      );
    }
    async function ie() {
      await M(
        async () => {
          const v = await Ec();
          g.value = v.count, y.value = v.totalBytes, ae(`缓存 ${v.count} 条，${vo(v.totalBytes)}`);
        },
        "正在读取缓存…",
        "读取缓存失败"
      );
    }
    async function _e() {
      window.confirm("确定清空本扩展的音频缓存吗？") && await M(
        async () => {
          await br(), g.value = 0, y.value = 0, ae("已清空音频缓存");
        },
        "正在清空缓存…",
        "清空缓存失败"
      );
    }
    function Te() {
      window.confirm("确定恢复默认设置吗？当前映射和密钥都会被清空。") && (Object.assign(n, qt(xt)), Object.assign(l, po()), ae("已恢复默认设置"));
    }
    function $e() {
      Z.value.includes(n.localGsviLanguage) || (n.localGsviLanguage = "", n.localGsviEmotion = "");
    }
    function Fe(v) {
      return go(l.local_gsvi.voices.find((c) => c.id === v));
    }
    function Ot(v, c) {
      return _o(
        l.local_gsvi.voices.find((f) => f.id === v),
        c
      );
    }
    return Qa(() => {
      O.value = St(), typeof window.matchMedia == "function" && (J = window.matchMedia("(prefers-color-scheme: dark)"), J.addEventListener("change", ln));
    }), qa(() => {
      window.clearTimeout(P), J?.removeEventListener("change", ln), J = null;
    }), ie().catch((v) => kn(v, "读取缓存失败")), (v, c) => (N(), V("div", {
      class: "tavern-multi-tts-settings",
      "data-color-scheme": O.value
    }, [
      u("div", Hd, [
        u("div", Kd, [
          u("b", null, U(e.displayName), 1),
          c[54] || (c[54] = u("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" }, null, -1))
        ]),
        u("div", zd, [
          u("div", Wd, [
            u("header", Jd, [
              u("h2", Xd, U(e.displayName), 1),
              u("span", Yd, U(e.version), 1)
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
              (N(), V("span", {
                key: q.value,
                class: "mtts-capsule-text mtts-fade",
                title: q.value
              }, U(q.value), 9, Zd))
            ], 2),
            o.value ? (N(), V("p", {
              key: o.value,
              class: et(["mtts-notice mtts-fade", { "is-error": a.value }]),
              role: "status"
            }, U(o.value), 3)) : We("", !0),
            u("label", Qd, [
              $(u("input", {
                "onUpdate:modelValue": c[0] || (c[0] = (f) => n.enabled = f),
                type: "checkbox"
              }, null, 512), [
                [Ys, n.enabled]
              ]),
              c[56] || (c[56] = u("span", null, "启用", -1))
            ]),
            u("div", qd, [
              u("button", {
                class: et(["mtts-tab", { "is-active": z.value }]),
                type: "button",
                role: "tab",
                "aria-label": "MiniMax",
                title: "MiniMax",
                "aria-selected": z.value,
                onClick: c[1] || (c[1] = (f) => ze("minimax"))
              }, " MiniMax ", 10, ef),
              u("button", {
                class: et(["mtts-tab", { "is-active": S.value }]),
                type: "button",
                role: "tab",
                "aria-label": "GSVI",
                title: "GSVI",
                "aria-selected": S.value,
                onClick: c[2] || (c[2] = (f) => ze("local_gsvi"))
              }, " GSVI ", 10, tf),
              u("button", {
                class: et(["mtts-tab", { "is-active": K.value }]),
                type: "button",
                role: "tab",
                "aria-label": "IndexTTS",
                title: "IndexTTS",
                "aria-selected": K.value,
                onClick: c[3] || (c[3] = (f) => ze("index_tts"))
              }, " Index ", 10, nf),
              u("button", {
                class: et(["mtts-tab", { "is-active": ne.value }]),
                type: "button",
                role: "tab",
                "aria-label": "Fish Audio",
                title: "Fish Audio",
                "aria-selected": ne.value,
                onClick: c[4] || (c[4] = (f) => ze("fish_audio"))
              }, " Fish ", 10, sf)
            ]),
            u("section", of, [
              c[86] || (c[86] = u("h3", {
                id: "mtts-service-title",
                class: "mtts-section-title"
              }, "语音服务", -1)),
              z.value ? (N(), V(W, { key: 0 }, [
                u("div", rf, [
                  c[57] || (c[57] = u("label", {
                    for: "mtts-minimax-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", af, [
                    $(u("input", {
                      id: "mtts-minimax-secret",
                      "onUpdate:modelValue": c[5] || (c[5] = (f) => n.apiKey = f),
                      class: "text_pole",
                      type: s.apiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, lf), [
                      [Vs, n.apiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": s.apiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[6] || (c[6] = (f) => s.apiKey = !s.apiKey)
                    }, U(s.apiKey ? "隐藏" : "显示"), 9, cf)
                  ])
                ]),
                u("div", uf, [
                  u("label", df, [
                    c[58] || (c[58] = u("span", { class: "mtts-label" }, "Group ID", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": c[7] || (c[7] = (f) => n.groupId = f),
                      class: "text_pole",
                      type: "text"
                    }, null, 512), [
                      [re, n.groupId]
                    ])
                  ]),
                  u("label", ff, [
                    c[60] || (c[60] = u("span", { class: "mtts-label" }, "区域", -1)),
                    $(u("select", {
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
                u("label", pf, [
                  c[61] || (c[61] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                  $(u("input", {
                    "onUpdate:modelValue": c[9] || (c[9] = (f) => n.voiceId = f),
                    class: "text_pole",
                    type: "text",
                    placeholder: "无 char 的台词使用"
                  }, null, 512), [
                    [re, n.voiceId]
                  ])
                ]),
                u("div", mf, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: r.value,
                    onClick: Y
                  }, " 检查连接 ", 8, hf),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: r.value,
                    onClick: c[10] || (c[10] = (f) => I(!0))
                  }, " 刷新音色 ", 8, gf)
                ]),
                Ne.value.length > 0 ? (N(), V("details", _f, [
                  c[70] || (c[70] = u("summary", null, [
                    u("i", {
                      class: "fa-solid fa-chevron-right mtts-fold-icon",
                      "aria-hidden": "true"
                    }),
                    dt(" 筛选音色 ")
                  ], -1)),
                  u("div", vf, [
                    u("div", yf, [
                      u("label", bf, [
                        c[62] || (c[62] = u("span", { class: "mtts-label" }, "搜索", -1)),
                        $(u("input", {
                          "onUpdate:modelValue": c[11] || (c[11] = (f) => l.minimax.filter.search = f),
                          class: "text_pole",
                          type: "search"
                        }, null, 512), [
                          [re, l.minimax.filter.search]
                        ])
                      ]),
                      u("label", xf, [
                        c[64] || (c[64] = u("span", { class: "mtts-label" }, "语言", -1)),
                        $(u("select", {
                          "onUpdate:modelValue": c[12] || (c[12] = (f) => l.minimax.filter.language = f),
                          class: "text_pole"
                        }, [
                          c[63] || (c[63] = u("option", { value: "all" }, "全部语言", -1)),
                          (N(!0), V(W, null, he(F.value, (f) => (N(), V("option", {
                            key: f,
                            value: f
                          }, U(f), 9, Tf))), 128))
                        ], 512), [
                          [ge, l.minimax.filter.language]
                        ])
                      ]),
                      u("label", Ef, [
                        c[66] || (c[66] = u("span", { class: "mtts-label" }, "性别", -1)),
                        $(u("select", {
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
                      u("label", wf, [
                        c[68] || (c[68] = u("span", { class: "mtts-label" }, "来源", -1)),
                        $(u("select", {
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
                    u("label", Sf, [
                      c[69] || (c[69] = u("span", { class: "mtts-label" }, "从列表填入默认音色", -1)),
                      u("select", {
                        class: "text_pole",
                        value: n.voiceId,
                        onChange: c[15] || (c[15] = (f) => A(f.target.value))
                      }, [
                        u("option", If, U(wt.value.length) + " 条可选", 1),
                        (N(!0), V(W, null, he(wt.value, (f) => (N(), V("option", {
                          key: f.id,
                          value: f.id
                        }, U(ut(ho)(f)), 9, Mf))), 128))
                      ], 40, Af)
                    ])
                  ])
                ])) : We("", !0)
              ], 64)) : K.value ? (N(), V(W, { key: 1 }, [
                u("div", Cf, [
                  u("label", Pf, [
                    c[71] || (c[71] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    $(u("input", {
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
                    disabled: r.value,
                    onClick: Y
                  }, " 检查连接 ", 8, Rf)
                ]),
                u("div", Nf, [
                  u("label", Vf, [
                    c[72] || (c[72] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[17] || (c[17] = (f) => n.indexTtsVoiceId = f),
                      class: "text_pole"
                    }, [
                      u("option", kf, U(He.value.length > 0 ? "请选择音色预设" : "先检查连接并拉取音色"), 1),
                      n.indexTtsVoiceId && !He.value.some((f) => f.id === n.indexTtsVoiceId) ? (N(), V("option", {
                        key: 0,
                        value: n.indexTtsVoiceId
                      }, U(n.indexTtsVoiceId), 9, Lf)) : We("", !0),
                      (N(!0), V(W, null, he(He.value, (f) => (N(), V("option", {
                        key: f.id,
                        value: f.id
                      }, U(f.name), 9, Of))), 128))
                    ], 512), [
                      [ge, n.indexTtsVoiceId]
                    ])
                  ]),
                  u("label", Gf, [
                    c[73] || (c[73] = u("span", { class: "mtts-label" }, "语言", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[18] || (c[18] = (f) => n.indexTtsLanguage = f),
                      class: "text_pole"
                    }, [
                      (N(!0), V(W, null, he(ut(ns), (f) => (N(), V("option", {
                        key: f,
                        value: f
                      }, U(f), 9, Df))), 128))
                    ], 512), [
                      [ge, n.indexTtsLanguage]
                    ])
                  ])
                ])
              ], 64)) : ne.value ? (N(), V(W, { key: 2 }, [
                u("div", $f, [
                  c[74] || (c[74] = u("label", {
                    for: "mtts-fish-audio-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", Ff, [
                    $(u("input", {
                      id: "mtts-fish-audio-secret",
                      "onUpdate:modelValue": c[19] || (c[19] = (f) => n.fishAudioApiKey = f),
                      class: "text_pole",
                      type: s.fishAudioApiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, Uf), [
                      [Vs, n.fishAudioApiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": s.fishAudioApiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[20] || (c[20] = (f) => s.fishAudioApiKey = !s.fishAudioApiKey)
                    }, U(s.fishAudioApiKey ? "隐藏" : "显示"), 9, jf)
                  ])
                ]),
                u("label", Bf, [
                  c[75] || (c[75] = u("span", { class: "mtts-label" }, "模型档位", -1)),
                  $(u("select", {
                    "onUpdate:modelValue": c[21] || (c[21] = (f) => n.fishAudioModel = f),
                    class: "text_pole"
                  }, [
                    (N(!0), V(W, null, he(ut(xi), (f) => (N(), V("option", {
                      key: f,
                      value: f
                    }, U(i[f]), 9, Hf))), 128))
                  ], 512), [
                    [ge, n.fishAudioModel]
                  ])
                ]),
                u("label", Kf, [
                  c[76] || (c[76] = u("span", { class: "mtts-label" }, "默认音色模型 ID", -1)),
                  $(u("input", {
                    "onUpdate:modelValue": c[22] || (c[22] = (f) => n.fishAudioReferenceId = f),
                    class: "text_pole",
                    type: "text",
                    list: "fish-audio-voice-suggestions",
                    placeholder: "可输入公共模型 ID"
                  }, null, 512), [
                    [re, n.fishAudioReferenceId]
                  ])
                ]),
                u("datalist", zf, [
                  (N(!0), V(W, null, he(Et.value, (f) => (N(), V("option", {
                    key: f.id,
                    value: f.id
                  }, U(f.name), 9, Wf))), 128))
                ]),
                c[77] || (c[77] = u("p", { class: "mtts-hint" }, " 可从 Fish Audio 音色页面复制模型 ID；“拉取模型”只读取当前账号自己的模型。 ", -1)),
                u("div", Jf, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: r.value,
                    onClick: Y
                  }, " 检查连接 ", 8, Xf),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: r.value,
                    onClick: c[23] || (c[23] = (f) => I(!0))
                  }, " 拉取模型 ", 8, Yf)
                ])
              ], 64)) : S.value ? (N(), V(W, { key: 3 }, [
                u("div", Zf, [
                  u("label", Qf, [
                    c[78] || (c[78] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    $(u("input", {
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
                    disabled: r.value,
                    onClick: Y
                  }, " 检查连接 ", 8, qf)
                ]),
                u("div", ep, [
                  u("label", tp, [
                    c[79] || (c[79] = u("span", { class: "mtts-label" }, "默认模型", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[25] || (c[25] = (f) => n.localGsviModel = f),
                      class: "text_pole",
                      onChange: $e
                    }, [
                      u("option", np, U(Ie.value.length > 0 ? "请选择" : "先检查连接并拉取模型"), 1),
                      (N(!0), V(W, null, he(Ie.value, (f) => (N(), V("option", {
                        key: f.id,
                        value: f.id
                      }, U(f.name), 9, sp))), 128))
                    ], 544), [
                      [ge, n.localGsviModel]
                    ])
                  ]),
                  u("label", ip, [
                    c[81] || (c[81] = u("span", { class: "mtts-label" }, "语种", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[26] || (c[26] = (f) => n.localGsviLanguage = f),
                      class: "text_pole"
                    }, [
                      c[80] || (c[80] = u("option", { value: "" }, "请选择", -1)),
                      (N(!0), V(W, null, he(Z.value, (f) => (N(), V("option", {
                        key: f,
                        value: f
                      }, U(f), 9, op))), 128))
                    ], 512), [
                      [ge, n.localGsviLanguage]
                    ])
                  ]),
                  u("label", rp, [
                    c[83] || (c[83] = u("span", { class: "mtts-label" }, "情绪", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[27] || (c[27] = (f) => n.localGsviEmotion = f),
                      class: "text_pole"
                    }, [
                      c[82] || (c[82] = u("option", { value: "" }, "请选择", -1)),
                      (N(!0), V(W, null, he(se.value, (f) => (N(), V("option", {
                        key: f,
                        value: f
                      }, U(f), 9, ap))), 128))
                    ], 512), [
                      [ge, n.localGsviEmotion]
                    ])
                  ])
                ])
              ], 64)) : We("", !0),
              u("div", lp, [
                u("label", cp, [
                  c[85] || (c[85] = u("span", { class: "mtts-label" }, "试听语言", -1)),
                  $(u("select", {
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
                  disabled: r.value,
                  onClick: c[29] || (c[29] = (f) => ee())
                }, U(ye.value), 9, up)
              ])
            ]),
            u("section", dp, [
              u("div", fp, [
                u("h3", pp, [
                  c[87] || (c[87] = dt(" 角色映射 ", -1)),
                  u("span", mp, U(de.value), 1)
                ]),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: x
                }, " + 添加角色 ")
              ]),
              de.value === 0 ? (N(), V("div", hp, [
                c[88] || (c[88] = u("p", { class: "mtts-empty-title" }, "还没有角色映射", -1)),
                c[89] || (c[89] = u("p", { class: "mtts-empty-copy" }, [
                  dt(" 添加角色后，带有 "),
                  u("code", null, '<say char="角色名">'),
                  dt(" 的台词才会生成语音。 ")
                ], -1)),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: x
                }, " ＋添加第一个角色 ")
              ])) : (N(), V(W, { key: 1 }, [
                z.value ? (N(!0), V(W, { key: 0 }, he(n.characterMappings, (f, Q) => (N(), V("article", {
                  key: `mm-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", gp, [
                    c[90] || (c[90] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, _p), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("label", vp, [
                    c[91] || (c[91] = u("span", { class: "mtts-label" }, "Voice ID", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.minimaxVoiceId = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, yp), [
                      [re, f.minimaxVoiceId]
                    ])
                  ]),
                  Ne.value.length > 0 ? (N(), V("label", bp, [
                    c[93] || (c[93] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                    u("select", {
                      class: "text_pole",
                      value: f.minimaxVoiceId,
                      onChange: (L) => f.minimaxVoiceId = L.target.value
                    }, [
                      c[92] || (c[92] = u("option", { value: "" }, "从列表选择", -1)),
                      (N(!0), V(W, null, he(wt.value, (L) => (N(), V("option", {
                        key: L.id,
                        value: L.id
                      }, U(ut(ho)(L)), 9, Tp))), 128))
                    ], 40, xp)
                  ])) : We("", !0),
                  u("div", Ep, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: r.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, wp),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => G(Q)
                    }, " 删除 ", 8, Sp)
                  ])
                ]))), 128)) : K.value ? (N(!0), V(W, { key: 1 }, he(n.indexTtsCharacterMappings, (f, Q) => (N(), V("article", {
                  key: `index-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", Ap, [
                    c[94] || (c[94] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Ip), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("div", Mp, [
                    u("label", Cp, [
                      c[95] || (c[95] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": (L) => f.indexTtsVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", Rp, U(He.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        f.indexTtsVoiceId && !He.value.some((L) => L.id === f.indexTtsVoiceId) ? (N(), V("option", {
                          key: 0,
                          value: f.indexTtsVoiceId
                        }, U(f.indexTtsVoiceId), 9, Np)) : We("", !0),
                        (N(!0), V(W, null, he(He.value, (L) => (N(), V("option", {
                          key: L.id,
                          value: L.id
                        }, U(L.name), 9, Vp))), 128))
                      ], 8, Pp), [
                        [ge, f.indexTtsVoiceId]
                      ])
                    ]),
                    u("label", kp, [
                      c[96] || (c[96] = u("span", { class: "mtts-label" }, "语言", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": (L) => f.indexTtsLanguage = L,
                        class: "text_pole"
                      }, [
                        (N(!0), V(W, null, he(ut(ns), (L) => (N(), V("option", {
                          key: L,
                          value: L
                        }, U(L), 9, Op))), 128))
                      ], 8, Lp), [
                        [ge, f.indexTtsLanguage]
                      ])
                    ])
                  ]),
                  u("div", Gp, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: r.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, Dp),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => G(Q)
                    }, " 删除 ", 8, $p)
                  ])
                ]))), 128)) : ne.value ? (N(!0), V(W, { key: 2 }, he(n.fishAudioCharacterMappings, (f, Q) => (N(), V("article", {
                  key: `fish-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", Fp, [
                    c[97] || (c[97] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Up), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("label", jp, [
                    c[98] || (c[98] = u("span", { class: "mtts-label" }, "Fish Audio 音色模型 ID", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.fishAudioReferenceId = L,
                      class: "text_pole",
                      type: "text",
                      list: "fish-audio-voice-suggestions"
                    }, null, 8, Bp), [
                      [re, f.fishAudioReferenceId]
                    ])
                  ]),
                  u("div", Hp, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: r.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, Kp),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => G(Q)
                    }, " 删除 ", 8, zp)
                  ])
                ]))), 128)) : S.value ? (N(!0), V(W, { key: 3 }, he(n.gsviCharacterMappings, (f, Q) => (N(), V("article", {
                  key: `gsvi-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", Wp, [
                    c[99] || (c[99] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    $(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Jp), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("div", Xp, [
                    u("label", Yp, [
                      c[100] || (c[100] = u("span", { class: "mtts-label" }, "模型", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", Qp, U(Ie.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        (N(!0), V(W, null, he(Ie.value, (L) => (N(), V("option", {
                          key: L.id,
                          value: L.id
                        }, U(L.name), 9, qp))), 128))
                      ], 8, Zp), [
                        [ge, f.gsviVoiceId]
                      ])
                    ]),
                    u("label", em, [
                      c[102] || (c[102] = u("span", { class: "mtts-label" }, "语种", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviLanguage = L,
                        class: "text_pole"
                      }, [
                        c[101] || (c[101] = u("option", { value: "" }, "请选择", -1)),
                        (N(!0), V(W, null, he(Fe(f.gsviVoiceId), (L) => (N(), V("option", {
                          key: L,
                          value: L
                        }, U(L), 9, nm))), 128))
                      ], 8, tm), [
                        [ge, f.gsviLanguage]
                      ])
                    ]),
                    u("label", sm, [
                      c[104] || (c[104] = u("span", { class: "mtts-label" }, "情绪", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviEmotion = L,
                        class: "text_pole"
                      }, [
                        c[103] || (c[103] = u("option", { value: "" }, "请选择", -1)),
                        (N(!0), V(W, null, he(Ot(f.gsviVoiceId, f.gsviLanguage), (L) => (N(), V("option", {
                          key: L,
                          value: L
                        }, U(L), 9, om))), 128))
                      ], 8, im), [
                        [ge, f.gsviEmotion]
                      ])
                    ])
                  ]),
                  u("div", rm, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: r.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, am),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => G(Q)
                    }, " 删除 ", 8, lm)
                  ])
                ]))), 128)) : We("", !0),
                Oe.value.length > 0 ? (N(), V("p", cm, " 重复角色名：" + U(Oe.value.join("、")) + "，最后一条完整映射生效。 ", 1)) : We("", !0)
              ], 64))
            ]),
            u("details", um, [
              c[109] || (c[109] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 映射方案（可选） ")
              ], -1)),
              u("div", dm, [
                c[108] || (c[108] = u("p", { class: "mtts-hint" }, "角色映射会自动保存；这里仅用于保存多套可切换方案。", -1)),
                u("label", fm, [
                  c[105] || (c[105] = u("span", { class: "mtts-label" }, "方案名称", -1)),
                  $(u("input", {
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
                u("label", pm, [
                  c[107] || (c[107] = u("span", { class: "mtts-label" }, "选择已有方案", -1)),
                  $(u("select", {
                    "onUpdate:modelValue": c[31] || (c[31] = (f) => d.value = f),
                    class: "text_pole"
                  }, [
                    c[106] || (c[106] = u("option", { value: "" }, "请选择方案", -1)),
                    (N(!0), V(W, null, he(Ke.value, (f) => (N(), V("option", {
                      key: f.name,
                      value: f.name
                    }, U(f.name) + "（" + U(f.mappings.length) + "） ", 9, mm))), 128))
                  ], 512), [
                    [ge, d.value]
                  ])
                ]),
                u("div", hm, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: !d.value,
                    onClick: D
                  }, " 载入方案 ", 8, gm),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: !d.value,
                    onClick: j
                  }, " 删除方案 ", 8, _m)
                ])
              ])
            ]),
            u("details", vm, [
              c[114] || (c[114] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 提示词注入 ")
              ], -1)),
              u("div", ym, [
                u("label", bm, [
                  $(u("input", {
                    "onUpdate:modelValue": c[32] || (c[32] = (f) => n.injectEnabled = f),
                    type: "checkbox"
                  }, null, 512), [
                    [Ys, n.injectEnabled]
                  ]),
                  c[110] || (c[110] = u("span", null, "注入 <say> 提示", -1))
                ]),
                u("label", xm, [
                  u("span", Tm, "注入深度 D" + U(n.injectDepth), 1),
                  $(u("input", {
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
                u("label", Em, [
                  c[112] || (c[112] = u("span", { class: "mtts-label" }, "注入角色", -1)),
                  $(u("select", {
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
                u("label", wm, [
                  c[113] || (c[113] = u("span", { class: "mtts-label" }, "注入模板", -1)),
                  K.value ? $((N(), V("textarea", {
                    key: 0,
                    "onUpdate:modelValue": c[35] || (c[35] = (f) => n.indexTtsInjectTemplate = f),
                    class: "text_pole mtts-inject-template",
                    rows: "12"
                  }, null, 512)), [
                    [re, n.indexTtsInjectTemplate]
                  ]) : ne.value ? $((N(), V("textarea", {
                    key: 1,
                    "onUpdate:modelValue": c[36] || (c[36] = (f) => n.fishAudioInjectTemplate = f),
                    class: "text_pole mtts-inject-template",
                    rows: "18"
                  }, null, 512)), [
                    [re, n.fishAudioInjectTemplate]
                  ]) : $((N(), V("textarea", {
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
            u("details", Sm, [
              c[119] || (c[119] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 生成与缓存 ")
              ], -1)),
              u("div", Am, [
                u("label", Im, [
                  c[116] || (c[116] = u("span", { class: "mtts-label" }, "预取", -1)),
                  $(u("select", {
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
                n.prefetchMode !== "manual" ? (N(), V("div", Mm, [
                  n.prefetchMode === "auto_first_n" ? (N(), V("label", Cm, [
                    c[117] || (c[117] = u("span", { class: "mtts-label" }, "前 N 句", -1)),
                    $(u("input", {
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
                  u("label", Pm, [
                    c[118] || (c[118] = u("span", { class: "mtts-label" }, "并发", -1)),
                    $(u("input", {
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
                u("p", Rm, " 缓存 " + U(g.value) + " 条 / " + U(Ee.value) + "，上限 100 条或 50MB。 ", 1),
                u("div", Nm, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: r.value,
                    onClick: ie
                  }, " 刷新缓存 ", 8, Vm),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: r.value,
                    onClick: _e
                  }, " 清空缓存 ", 8, km)
                ])
              ])
            ]),
            u("details", Lm, [
              c[126] || (c[126] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 高级设置 ")
              ], -1)),
              u("div", Om, [
                z.value ? (N(), V(W, { key: 0 }, [
                  u("label", Gm, [
                    c[120] || (c[120] = u("span", { class: "mtts-label" }, "模型", -1)),
                    $(u("select", {
                      "onUpdate:modelValue": c[41] || (c[41] = (f) => n.model = f),
                      class: "text_pole"
                    }, [
                      (N(!0), V(W, null, he(ut(Sr), (f) => (N(), V("option", {
                        key: f,
                        value: f
                      }, U(f), 9, Dm))), 128))
                    ], 512), [
                      [ge, n.model]
                    ])
                  ]),
                  u("label", $m, [
                    u("span", Fm, "语速 " + U(n.speed.toFixed(2)), 1),
                    $(u("input", {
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
                  u("label", Um, [
                    u("span", jm, "音量 " + U(n.vol.toFixed(2)), 1),
                    $(u("input", {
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
                ], 64)) : S.value ? (N(), V(W, { key: 1 }, [
                  u("label", Bm, [
                    u("span", Hm, "语速 " + U(n.speed.toFixed(2)), 1),
                    $(u("input", {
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
                  u("div", Km, [
                    c[121] || (c[121] = u("label", {
                      for: "mtts-gsvi-secret",
                      class: "mtts-label"
                    }, "鉴权 Token", -1)),
                    u("div", zm, [
                      $(u("input", {
                        id: "mtts-gsvi-secret",
                        "onUpdate:modelValue": c[45] || (c[45] = (f) => n.localGsviAuthToken = f),
                        class: "text_pole",
                        type: s.localGsviAuthToken ? "text" : "password",
                        autocomplete: "off",
                        spellcheck: "false"
                      }, null, 8, Wm), [
                        [Vs, n.localGsviAuthToken]
                      ]),
                      u("button", {
                        type: "button",
                        class: "mtts-btn mtts-btn-secondary",
                        "aria-label": s.localGsviAuthToken ? "隐藏鉴权 Token" : "显示鉴权 Token",
                        onClick: c[46] || (c[46] = (f) => s.localGsviAuthToken = !s.localGsviAuthToken)
                      }, U(s.localGsviAuthToken ? "隐藏" : "显示"), 9, Jm)
                    ])
                  ]),
                  u("div", Xm, [
                    u("label", Ym, [
                      c[122] || (c[122] = u("span", { class: "mtts-label" }, "文本语言", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": c[47] || (c[47] = (f) => n.localGsviTextLang = f),
                        class: "text_pole"
                      }, [
                        (N(!0), V(W, null, he(ut(Od), (f) => (N(), V("option", {
                          key: f,
                          value: f
                        }, U(f), 9, Zm))), 128))
                      ], 512), [
                        [ge, n.localGsviTextLang]
                      ])
                    ]),
                    u("label", Qm, [
                      c[123] || (c[123] = u("span", { class: "mtts-label" }, "切分", -1)),
                      $(u("select", {
                        "onUpdate:modelValue": c[48] || (c[48] = (f) => n.localGsviTextSplitMethod = f),
                        class: "text_pole"
                      }, [
                        (N(!0), V(W, null, he(ut(Gd), (f) => (N(), V("option", {
                          key: f,
                          value: f
                        }, U(f), 9, qm))), 128))
                      ], 512), [
                        [ge, n.localGsviTextSplitMethod]
                      ])
                    ])
                  ]),
                  u("label", eh, [
                    u("span", th, "Batch " + U(n.localGsviBatchSize), 1),
                    $(u("input", {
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
                ], 64)) : K.value ? (N(), V(W, { key: 2 }, [
                  u("label", nh, [
                    u("span", sh, "时长系数 " + U(n.indexTtsDurationFactor.toFixed(2)), 1),
                    c[124] || (c[124] = u("p", { class: "mtts-hint" }, "快 ← 不变 → 慢，与 IndexTTS WebUI 相同", -1)),
                    $(u("input", {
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
                  u("label", ih, [
                    u("span", oh, "情感权重 " + U(n.indexTtsEmoWeight.toFixed(2)), 1),
                    $(u("input", {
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
                ], 64)) : ne.value ? (N(), V(W, { key: 3 }, [
                  u("label", rh, [
                    u("span", ah, "语速 " + U(n.fishAudioSpeed.toFixed(2)), 1),
                    $(u("input", {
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
                  u("label", lh, [
                    u("span", ch, "音量 " + U(n.fishAudioVolume.toFixed(2)) + " dB", 1),
                    $(u("input", {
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
                "is-saved": T.value === "saved",
                "is-error": T.value === "error"
              }]),
              role: "status",
              "aria-live": "polite"
            }, [
              (N(), V("span", {
                key: T.value,
                class: "mtts-fade"
              }, U(De.value), 1))
            ], 2)
          ])
        ])
      ])
    ], 8, Bd));
  }
});
let fn = null, pn = null, Tn = null;
function dh() {
  return qt(Qr().readRawSettings());
}
function fh() {
  return Tn ??= Sd(Pd(dh)), Tn;
}
function rn() {
  return pn || (pn = Wc(
    Qr(),
    {
      mount(e, t) {
        fn?.unmount(), fn = cc(uh, {
          displayName: Ac,
          version: Ic,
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
      stopPlayback: xr,
      clearCache: br,
      startRuntime: () => fh().start(),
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
async function ph() {
  await an("onInstall", () => rn().install());
}
async function mh() {
  await an("onActivate", () => rn().activate());
}
async function hh() {
  await an("onEnable", () => rn().activate());
}
async function gh() {
  await an("onDisable", () => rn().disable());
}
async function _h() {
  await an("onClean", () => rn().clean());
}
async function vh() {
  await an("onDelete", () => rn().delete());
}
export {
  mh as onActivate,
  _h as onClean,
  vh as onDelete,
  gh as onDisable,
  hh as onEnable,
  ph as onInstall
};
//# sourceMappingURL=index.js.map
