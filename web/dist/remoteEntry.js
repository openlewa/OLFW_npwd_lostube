let E, T, x;
let __tla = (async () => {
  const g = {}, m = /* @__PURE__ */ new Set([
    "Module",
    "__esModule",
    "default",
    "_export_sfc"
  ]);
  let b = {
    "./config": () => (E([], false, "./config"), y("./__federation_expose_Config-B2I0HAnX.js").then((e) => Object.keys(e).every((o) => m.has(o)) ? () => e.default : () => e))
  };
  let p;
  p = {};
  E = (e, o, l) => {
    const r = import.meta.url;
    if (typeof r > "u") {
      console.warn('The remote style takes effect only when the build.target option in the vite.config.ts file is higher than that of "es2020".');
      return;
    }
    const i = r.substring(0, r.lastIndexOf("remoteEntry.js")), a = "/";
    "", e.forEach((_) => {
      let n = "";
      const c = a || i;
      if (c) {
        const s = {
          trailing: (t) => t.endsWith("/") ? t.slice(0, -1) : t,
          leading: (t) => t.startsWith("/") ? t.slice(1) : t
        }, w = (t) => t.startsWith("http") || t.startsWith("//"), d = s.trailing(c), h = s.leading(_), u = s.trailing(i);
        w(c) ? n = [
          d,
          h
        ].filter(Boolean).join("/") : u.includes(d) ? n = [
          u,
          h
        ].filter(Boolean).join("/") : n = [
          u + d,
          h
        ].filter(Boolean).join("/");
      } else n = _;
      if (o) {
        const s = "css__npwd_lostube__" + l;
        window[s] = window[s] || [], window[s].push(n);
        return;
      }
      if (n in p) return;
      p[n] = true;
      const f = document.createElement("link");
      f.rel = "stylesheet", f.href = n, document.head.appendChild(f);
    });
  };
  async function y(e) {
    return g[e] ?? (g[e] = import(e).then(async (m2) => {
      await m2.__tla;
      return m2;
    })), g[e];
  }
  T = (e) => {
    if (!b[e]) throw new Error("Can not find remote module " + e);
    return b[e]();
  };
  x = (e) => {
    globalThis.__federation_shared__ = globalThis.__federation_shared__ || {}, Object.entries(e).forEach(([o, l]) => {
      for (const [r, i] of Object.entries(l)) {
        const a = i.scope || "default";
        globalThis.__federation_shared__[a] = globalThis.__federation_shared__[a] || {};
        const _ = globalThis.__federation_shared__[a];
        (_[o] = _[o] || {})[r] = i;
      }
    });
  };
})();
export {
  __tla,
  E as dynamicLoadingCss,
  T as get,
  x as init
};
