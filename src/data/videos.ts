export type RestaurantVideo = {
  id: string;
  title: string;
  description?: string;
  src?: string; // رابط الفيديو - يُضاف لاحقًا من صاحب المطعم
  poster?: string; // صورة غلاف الفيديو
  duration?: string;
};

export const heroVideo: RestaurantVideo = {
    id: "warak-enab",
    title: "ورق عنب كوارع",
    description: "طاجن ورق العنب بالكوارع",
    duration: "1:09",
    src: "/videos/warak-enab.mp4",
    poster: "/videos/warak-enab.jpg",
  };

export const videos: RestaurantVideo[] = [
  {
    id: "serving",
    title: "تقديم الأكل",
    description: "طريقة التقديم عند أبو الحديد",
    duration: "1:07",
    src: "/videos/serving.mp4",
    poster: "/videos/serving.jpg",
  },
  {
    id: "hamam",
    title: "الحمام",
    description: "حمام أبو الحديد",
    duration: "0:47",
    src: "/videos/hamam.mp4",
    poster: "/videos/hamam.jpg",
  },
  {
    id: "kebda",
    title: "الكبدة",
    description: "كبدة أبو الحديد",
    duration: "0:38",
    src: "/videos/kebda.mp4",
    poster: "/videos/kebda.jpg",
  },
];
