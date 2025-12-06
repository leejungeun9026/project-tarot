// Vite 기능: 폴더 안 jpg 파일을 한 번에 import
const modules = import.meta.glob("../assets/deck/RWS_Tarot_*.jpg", {
  eager: true,
});

// id(1~78) -> 이미지 URL 매핑 객체
const TAROT_IMAGES = {};

for (const path in modules) {
  const match = path.match(/RWS_Tarot_(\d+)\.jpg$/);
  if (match) {
    const id = Number(match[1]); // "1" → 1
    // Vite에서 이미지 default export에 실제 URL이 들어 있음
    TAROT_IMAGES[id] = modules[path].default;
  }
}

export const getCardImg = (id) => {
  const numId = Number(id);
  return TAROT_IMAGES[numId] || null;
};

export const TAROT_IMAGE_MAP = TAROT_IMAGES;
