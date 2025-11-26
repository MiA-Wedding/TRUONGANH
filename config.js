/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Long Trường   ",
  brideName: "Ngọc Ánh",

  weddingDate: "12/07/2025  10:30:00",
  location: "564 Đ. Láng, Trung Hoà, Đống Đa, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/ASiN2KkBTjmEHFRh7",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5223.025171583844!2d105.80871730000001!3d21.0127841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab61ca684e55%3A0x84060fda4e2fd737!2zNTY0IMSQLiBMw6FuZywgVHJ1bmcgSG_DoCwgxJDhu5FuZyDEkGEsIEjDoCBO4buZaSAxMTUxMw!5e1!3m2!1svi!2s!4v1764050591655!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/LE DUONG 2.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/dHnWFhlzjB4",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Long Trường",
      parents: "Bố: Phan Long Chiến <br>Mẹ: Nguyễn Thị Đạo",
      address: "Địa chỉ: Số nhà 11 ngách 1 xóm Côn-thôn Đống-Cao Viên-Thanh Oai-HÀ nội "
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Ngọc Ánh ",
      parents: "Bố: Nguyễn Mai Sinh <br>Mẹ: Phạm Thị Thuý",
      address: "Địa chỉ: Số nhà 21 ngách 25/43 Vũ Ngọc Phan  "
    }
  },
};
