import { j as o, A as n, __tla as __tla_0 } from "./App-CRzAEokv.js";
let e, s;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  let t, i;
  t = () => o.jsxs("svg", {
    width: "100%",
    height: "100%",
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("rect", {
        width: "64",
        height: "64",
        rx: "14",
        fill: "#c62828"
      }),
      o.jsx("path", {
        d: "M26 20L46 32L26 44V20Z",
        fill: "#fff"
      })
    ]
  });
  i = t;
  s = "/npwd_lostube";
  e = () => ({
    id: "npwd_lostube",
    nameLocale: "LostUbe",
    color: "#fff",
    backgroundColor: "#c62828",
    path: s,
    icon: t,
    app: n,
    notificationIcon: i
  });
});
export {
  __tla,
  e as default,
  s as path
};
