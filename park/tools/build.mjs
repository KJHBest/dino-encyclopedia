// 다이노 파크 코드를 묶어요.
//   js/bundle.js  테마파크 (main.js)
//   js/viewer.js  백과사전의 "3D로 보기" (view3d.js)
// 옛 아이패드(iPadOS 15)의 사파리도 알아듣는 문법으로 바꿔 줍니다.
// (import map, class static 블록 같은 새 기능은 iPadOS 16.4부터라서요)
// 사용: cd park/tools && npm install && npm run build
import * as esbuild from "esbuild";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const park = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(park, "vendor", "three");

// "three" 와 "three/addons/..." 를 vendor 폴더의 파일로 연결
const threeAlias = {
  name: "three-alias",
  setup(build) {
    build.onResolve({ filter: /^three$/ }, () => ({ path: path.join(vendor, "three.module.js") }));
    build.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: path.join(vendor, "addons", a.path.slice("three/addons/".length)) }));
  },
};
// "encyclopedia": 백과사전의 data.js에서 테마파크에 사는 종만 골라 담아요
const encyclopedia = {
  name: "encyclopedia",
  setup(build) {
    build.onResolve({ filter: /^encyclopedia$/ }, () => ({ path: "encyclopedia", namespace: "book" }));
    build.onLoad({ filter: /.*/, namespace: "book" }, () => {
      const all = new Function(`${readFileSync(path.join(park, "..", "data.js"), "utf8")}; return DINOSAURS;`)();
      const used = readFileSync(path.join(park, "js", "dinodata.js"), "utf8");
      return { contents: `export default ${JSON.stringify(all.filter((d) => new RegExp(`\\b${d.id}\\b`).test(used)))}`, loader: "js" };
    });
  },
};

const common = { bundle: true, format: "iife", target: ["safari15", "ios15"], minify: true, legalComments: "eof", plugins: [threeAlias, encyclopedia], logLevel: "info" };
for (const [from, to] of [["main.js", "bundle.js"], ["view3d.js", "viewer.js"]]) {
  await esbuild.build({ ...common, entryPoints: [path.join(park, "js", from)], outfile: path.join(park, "js", to) });
}
