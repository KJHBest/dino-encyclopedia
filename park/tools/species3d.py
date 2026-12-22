"""3D로 만들 종 목록: 몸 종류, 뼈대 설정, 그림에서 떼어 낼 때의 설명

몸 종류(rig.py의 GROUP): theropod 큰 두 발 / ostrich 타조 모양 / ornitho 작은 두 발 초식 / hadro 네 발 오리주둥이
  sauropod 목 긴 공룡 / stego 골판 / ankylo 갑옷 / cera 뿔 / croc 악어 / ptero 날개 / swim 헤엄 / plesio 목 긴 헤엄 / turtle 거북
"""

BIPED = "both arms, both legs and both feet fully visible and standing apart in a neutral standing pose, mouth closed, tail straight"
QUAD = "all four legs fully visible, separated from each other and standing apart in a neutral standing pose with every foot flat, mouth closed, tail straight"
FLY = "gliding with both wings fully spread out flat and symmetrical to the left and right, head pointing straight forward, legs stretched back, mouth closed"
SWIM = "swimming with all four flippers spread out to the sides, body and tail straight, mouth closed"

# id: (몸 종류, 뼈대 설정, 자세, 덧붙일 설명)
SPECIES = {
    # 트라이아스기 붉은 계곡
    "coelophysis": ("theropod", {}, BIPED, ""),
    "plateosaurus": ("theropod", {"head": 0.06, "neck": 3}, BIPED, "The back is level and horizontal like a balance beam, belly parallel to the ground, the tail straight out behind at hip height, the long neck reaching forward and up."),
    "herrerasaurus": ("theropod", {}, BIPED, ""),
    "postosuchus": ("croc", {}, QUAD, "A land-living crocodile relative with straight legs held under its body, standing on all four legs, row of bony plates on the back."),
    # 쥐라기 고사리 평원
    "brachiosaurus": ("sauropod", {}, QUAD, "The very long neck is held up high, front legs longer than the hind legs."),
    "diplodocus": ("sauropod", {}, QUAD, "Long neck stretched forward, very long thin tail."),
    "stegosaurus": ("stego", {}, QUAD, "Two rows of big plates on the back, four tail spikes."),
    "allosaurus": ("theropod", {}, BIPED, ""),
    "ceratosaurus": ("theropod", {}, BIPED, "A horn on the nose."),
    "compsognathus": ("theropod", {}, BIPED, ""),
    # 쥐라기 안개 숲
    "kentrosaurus": ("stego", {}, QUAD, "Small plates on the neck and front of the back, long spikes on the hips and tail."),
    "mamenchisaurus": ("sauropod", {}, QUAD, "Extremely long neck stretched forward and slightly up."),
    "dilophosaurus": ("theropod", {}, BIPED, "Two thin crests on the head."),
    # 백악기 평원
    "tyrannosaurus": ("theropod", {}, BIPED, ""),
    "triceratops": ("cera", {}, QUAD, "Three horns and a big frill."),
    "ankylosaurus": ("ankylo", {}, QUAD, "Armored back and a round tail club."),
    "pachycephalosaurus": ("ornitho", {"neck": 2}, BIPED, "A thick dome on the head."),
    "edmontosaurus": ("hadro", {}, QUAD, ""),
    # 볏 공룡 강가
    "parasaurolophus": ("hadro", {}, QUAD, "A long curved crest on the back of the head."),
    "corythosaurus": ("hadro", {}, QUAD, "A tall round helmet crest."),
    "styracosaurus": ("cera", {}, QUAD, "One nose horn and long spikes around the frill."),
    "kosmoceratops": ("cera", {}, QUAD, "Many small horns folded forward on the frill."),
    # 고비 사막
    "velociraptor": ("theropod", {}, BIPED, "Feathered body and wing-like arms."),
    "protoceratops": ("cera", {}, QUAD, ""),
    "therizinosaurus": ("theropod", {"head": 0.05, "neck": 3}, BIPED, "Very long claws on the hands, long neck held up, pot belly."),
    "gallimimus": ("ostrich", {}, BIPED, "Long neck held up, long slim legs."),
    "citipati": ("ostrich", {"head": 0.08}, BIPED, "A crest on the head, feathered arms and tail fan."),
    "deinocheirus": ("ostrich", {"head": 0.09}, BIPED, "A hump on the back, long arms with big claws, duck-like bill."),
    # 남쪽 초원
    "carnotaurus": ("theropod", {}, BIPED, "Two horns above the eyes and tiny arms."),
    "giganotosaurus": ("theropod", {}, BIPED, ""),
    "argentinosaurus": ("sauropod", {}, QUAD, "Gigantic heavy body, long neck held forward and up."),
    "amargasaurus": ("sauropod", {"neck": 4}, QUAD, "Two rows of long spines on the neck."),
    # 늪과 호수
    "spinosaurus": ("theropod", {"head": 0.13, "neck": 3}, BIPED, "Standing only on the two strong hind legs with the body level, both clawed arms held up off the ground in front of the chest, never on four legs. A tall sail on the back, long narrow crocodile-like snout held forward. The long tail is tall and flat like the tail of a giant newt: a high thin fin runs evenly along the whole top of the tail from the hips to the tip, no round paddle at the end."),
    "baryonyx": ("theropod", {"head": 0.13}, BIPED, "The head is held up high and forward above the shoulders, the snout horizontal, the back level. Crocodile-like snout and big thumb claws."),
    "iguanodon": ("hadro", {}, QUAD, "Thumb spikes on the hands."),
    "sarcosuchus": ("croc", {}, "all four short sprawling legs fully visible and spread to the sides, belly low, mouth closed, tail straight", "A gigantic crocodile."),
    # 눈 언덕
    "yutyrannus": ("theropod", {}, BIPED, "Covered in shaggy feathers."),
    "pachyrhinosaurus": ("cera", {}, QUAD, "A thick bony boss on the nose instead of a horn."),
    "cryolophosaurus": ("theropod", {}, BIPED, "A crest standing across the top of the head."),
    # 우리나라 공룡 동산
    "koreaceratops": ("cera", {"neck": 1, "head": 0.2}, QUAD, "A tall fin-like tail."),
    "koreanosaurus": ("hadro", {}, QUAD, "A small burrowing plant-eater that walks on all four legs."),
    "doolysaurus": ("ornitho", {"neck": 2, "head": 0.16}, BIPED, "A cute fluffy baby dinosaur."),
    # 깃털 숲
    "deinonychus": ("theropod", {}, BIPED, "Feathered body and wing-like arms, stiff tail."),
    "psittacosaurus": ("ornitho", {"neck": 1, "head": 0.13}, BIPED, "Parrot beak, bristles on the tail."),
    "microraptor": ("ptero", {}, "gliding with both feathered wings and both feathered legs spread out flat and symmetrical, long tail straight behind, head pointing straight forward", "Glossy black feathers."),
    # 바다
    "mosasaurus": ("swim", {}, SWIM, "Tail with a fin."),
    "elasmosaurus": ("plesio", {"yaw": 180}, SWIM, "Extremely long straight neck, tiny head."),
    "ophthalmosaurus": ("swim", {"tail": 5, "yaw": 90}, SWIM, "Dolphin shape with a back fin and a crescent tail fin."),
    "archelon": ("turtle", {"fin_z_back": (-0.42, -0.35), "tailtip": (0, 0.24, -0.46)}, SWIM, "A giant sea turtle."),
    # 하늘
    "pteranodon": ("ptero", {"pitch": 18}, FLY, "A long crest on the back of the head."),
    "quetzalcoatlus": ("ptero", {}, FLY, "A very long neck and long pointed beak."),
    "rhamphorhynchus": ("ptero", {}, FLY, "A long thin tail with a diamond-shaped tip."),
}

NAMES = {"doolysaurus": "small fluffy baby dinosaur", "koreaceratops": "Koreaceratops", "sarcosuchus": "giant crocodile Sarcosuchus"}


# 옆모습 그림으로는 3D가 헷갈리는 종: 볏이 둘로 갈라지거나 다리가 넷이 돼요 → 비스듬한 앞모습으로 다시 그려요
ANGLED = {
    "parasaurolophus": "It has exactly one single crest: one curved tube growing from the middle of the top of the head and pointing back, exactly in the middle between the two eyes.",
    "velociraptor": "It is a biped with exactly two legs and two feathered arms: one leg is a little in front of the other, both feet are flat on the ground, and the two feathered arms are held folded high against the chest, far above the ground, so that both legs are completely visible.",
    "pteranodon": "It has exactly one single long crest growing from the middle of the back of the head, exactly in the middle between the two eyes.",
    "quetzalcoatlus": "",
    "rhamphorhynchus": "",
    # 털이 너무 덥수룩하면 3D가 구멍투성이가 돼요 → 몸에 매끈하게 붙은 깃털로
    "yutyrannus": "Its plumage is short, dense, smooth and sleek like the feathers of an emperor penguin, lying completely flat against the skin, with no loose strands, no fringe and no gaps; the outline of the body is clean and solid.",
    "deinonychus": "It is a biped with exactly two legs and two feathered arms: one leg is a little in front of the other, both feet are flat on the ground, and the two feathered arms are held folded high against the chest, far above the ground, so that both legs are completely visible.",
    "koreaceratops": "It has exactly one single small neck frill: one short smooth bony collar behind the top of the head, joined in the middle without any gap, low and close to the neck, not two separate ears.",
    "cryolophosaurus": "It has exactly one single crest: a low wide fan that stands across the forehead from the left eye to the right eye like a Spanish comb, seen from the front as one wide half circle.",
}


def angled_prompt(sid):
    kind, _, _, extra = SPECIES[sid]
    name = NAMES.get(sid, sid.capitalize())
    if kind == "ptero":
        view = ("Show this exact " + name + " from a new camera angle. The camera is high up in the air in front of the animal and looks down at it from 50 degrees above. "
                "The animal glides toward the camera. The complete left wing stretches out to the left side of the picture and the complete right wing stretches out to the right side of the picture, "
                "both wings flat, straight, fully open, the same length and symmetrical, each wing is one single smooth surface with one pointed tip. The upper side of the back and of both wings is visible. The mouth is closed.")
    else:
        view = ("Show this exact " + name + " from a new camera angle. The camera stands in front of the animal and a little to its side at the height of its chest, and the animal is turned 45 degrees toward the camera: "
                "its face, both eyes, its chest, its side and every leg are visible at the same time, and the tail goes away to the back. Neutral standing pose, mouth closed.")
    return (f"{view} {extra} {ANGLED.get(sid, '')} The whole body is visible from snout to tail tip with a little empty space around it, alone on a plain solid light gray studio background. "
            "Same photorealistic skin detail and same colors as in the picture. Even soft studio lighting, no cast shadow, no ground, no water, no plants, only one animal, nothing else.")


def view_of(sid):
    kind = SPECIES[sid][0]
    if kind == "ptero":
        return "Seen from the front and slightly above in a three-quarter view"
    if kind in ("swim", "plesio", "turtle"):
        return "Three-quarter view from the front left and slightly above"
    return "Three-quarter side view from the front left"


def prompt_of(sid):
    kind, _, pose, extra = SPECIES[sid]
    name = NAMES.get(sid, sid.capitalize())
    return (f"Isolate this exact {name} alone on a plain solid light gray studio background. {view_of(sid)}, "
            f"the whole body visible from snout to tail tip with a little empty space around it, {pose}. {extra} "
            "Same photorealistic skin detail and same colors as in the picture. Even soft studio lighting, no cast shadow, "
            "no ground, no water, no plants, only one animal, nothing else.")
