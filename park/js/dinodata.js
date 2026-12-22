// 테마파크에 사는 친구들: 어느 구역에 몇 마리씩 사는지
// 이름과 설명은 백과사전의 data.js를 그대로 써요 (tools/build.mjs가 "encyclopedia"로 이어 줘요)
import ALL from "encyclopedia";

// 구역: { 종: 마릿수 }. 세 마리가 넘는 무리에는 아기도 한 마리 섞여 있어요.
const HOMES = {
  tria: { coelophysis: 5, plateosaurus: 3, herrerasaurus: 2, postosuchus: 2 },
  jura: { brachiosaurus: 3, diplodocus: 3, stegosaurus: 3, allosaurus: 1, ceratosaurus: 1, compsognathus: 5 },
  forest: { kentrosaurus: 3, mamenchisaurus: 2, dilophosaurus: 2 },
  cret: { tyrannosaurus: 2, triceratops: 4, ankylosaurus: 2, pachycephalosaurus: 3, edmontosaurus: 4 },
  crest: { parasaurolophus: 4, corythosaurus: 3, styracosaurus: 3, kosmoceratops: 2 },
  gobi: { velociraptor: 4, protoceratops: 5, therizinosaurus: 2, gallimimus: 5, citipati: 2, deinocheirus: 1 },
  pampa: { carnotaurus: 1, giganotosaurus: 1, argentinosaurus: 2, amargasaurus: 3 },
  lake: { spinosaurus: 1, baryonyx: 1, iguanodon: 3, sarcosuchus: 2 },
  snow: { yutyrannus: 2, pachyrhinosaurus: 4, cryolophosaurus: 1 },
  korea: { koreaceratops: 4, koreanosaurus: 3, doolysaurus: 5 },
  feather: { deinonychus: 3, psittacosaurus: 4, microraptor: 2 },
  sea: { mosasaurus: 1, elasmosaurus: 2, ophthalmosaurus: 3, archelon: 2 },
  sky: { pteranodon: 4, quetzalcoatlus: 2, rhamphorhynchus: 4 },
};

export const PARK_DINOS = Object.entries(HOMES).flatMap(([zone, list]) => Object.entries(list).map(([id, count]) => {
  const d = ALL.find((x) => x.id === id);
  if (!d) throw new Error(`백과사전에 ${id}가 없어요`);
  return { ...d, zone, count };
}));
