// 어떤 기기인지 알아보기 (테마파크와 백과사전의 "3D로 보기"가 같이 써요)
export const isIOS =
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); // 아이패드는 맥인 척해요

// 옛 기기: iPadOS 15까지의 아이패드(메모리 2GB)나 메모리가 2GB 이하인 휴대폰
// 홈 화면 아이콘으로 열면 버전 번호를 알려 주지 않아서, 사파리 16에 생긴 기능이 있는지로 알아봐요.
const before16 = isIOS && !(window.CSS && CSS.supports && CSS.supports("container-type", "inline-size"));
export const isOld = before16 || (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2);
