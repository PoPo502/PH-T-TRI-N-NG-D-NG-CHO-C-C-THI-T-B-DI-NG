export interface CookingStep {
  id: number;
  title: string;
  shortDesc: string;
  detail: string;
  timerMinutes: number;
  image: string;
}

export interface Recipe {
  id: string;
  name: string;
  author: string;
  time: string;
  difficulty: string;
  rating: number;
  calories: number;
  likes: number;
  comments: number;
  listImage: string;
  detailImage: string;
  cookingImage: string;
  description: string;
  servings: number;
  ingredients: { name: string; amount: string }[];
  nutrition: { label: string; value: string }[];
  steps: CookingStep[];
}

export const recipes: Recipe[] = [
  {
    id: "thit-kho-tau",
    name: "Thịt kho tàu",
    author: "Chef Nguyễn Văn A",
    time: "120 phút",
    difficulty: "Trung bình",
    rating: 4.8,
    calories: 450.9,
    likes: 200,
    comments: 20,
    listImage: "figma:asset/0f7aba4dc197df38a5082e05ea509cc53d7f26df.png",
    detailImage: "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png",
    cookingImage: "figma:asset/0069f40b2158ee4bc7de727102b507ceca4f5d2a.png",
    description:
      "Thịt kho tàu là món ăn truyền thống của người Việt Nam, đặc biệt phổ biến trong dịp Tết Nguyên Đán. Hương vị đậm đà, thịt mềm tan, trứng thấm gia vị.",
    servings: 3,
    ingredients: [
      { name: "Thịt ba chỉ", amount: "500g" },
      { name: "Trứng vịt", amount: "4 quả" },
      { name: "Nước mắm", amount: "3 muỗng canh" },
      { name: "Đường", amount: "2 muỗng canh" },
      { name: "Tiêu xay", amount: "1 muỗng cà phê" },
      { name: "Hành tỏi băm", amount: "1 muỗng canh" },
      { name: "Nước dừa tươi", amount: "500ml" },
    ],
    nutrition: [
      { label: "Calories", value: "450.9 kcal" },
      { label: "Protein", value: "28g" },
      { label: "Chất béo", value: "32g" },
      { label: "Carbs", value: "15g" },
      { label: "Natri", value: "820mg" },
    ],
    steps: [
      {
        id: 1,
        title: "Ướp thịt",
        shortDesc: "Rửa sạch thịt, cắt miếng vừa ăn, luộc và bóc sạch vỏ trứng",
        detail:
          "Thịt ba chỉ hay thịt chân giò sau khi mua về thì rửa sạch với nước muối, để ráo sau đó cắt miếng vừa ăn rồi cho vào tô, nên chọn thịt có da mỏng để kho được ngon, mau mềm hơn và không bị ngấy.\n\nLần lượt nêm vào tô 1 muỗng canh hành băm, 1 muỗng canh tỏi băm, 3 muỗng canh nước mắm, 2 muỗng canh đường, 1/3 muỗng canh hạt nêm và 1 muỗng cà phê tiêu, trộn đều.\n\nDùng màng bọc thực phẩm bọc tô thịt lại, ướp ít nhất trong 1 tiếng cho thịt thấm gia vị.",
        timerMinutes: 60,
        image: "figma:asset/0069f40b2158ee4bc7de727102b507ceca4f5d2a.png",
      },
      {
        id: 2,
        title: "Thắng nước màu",
        shortDesc: "Ướp thịt với nước mắm, đường, tiêu, hành tỏi khoảng 30p",
        detail:
          "Bắc nồi lên bếp, cho vào nồi 1 muỗng cà phê đường đun với lửa vừa, cùng lúc đó dùng đũa khuấy đều đến khi nước đường trở màu nâu cánh gián thì tắt bếp.\n\nChờ đường nguội thì màu sẽ đậm hơn, đổ thêm 1/2 chén (chén ăn cơm) nước lọc cho loãng bớt.",
        timerMinutes: 7,
        image: "figma:asset/4cb09c888391bfd45ac9c1d42d6d5ff5dc4617db.png",
      },
      {
        id: 3,
        title: "Xào thịt",
        shortDesc: "Thắng đường tới màu cánh gián để làm nước màu sau đó cho thịt vào đảo tới khi săn lại",
        detail:
          "Bắc nồi lên bếp với lửa lớn, cho vào nồi 1 muỗng canh dầu ăn. Khi dầu nóng, cho thịt vào xào cùng nước màu đã thắng ở bước trước.\n\nĐảo đều tay cho đến khi thịt săn lại và được phủ đều màu nâu bóng đẹp. Thêm nước mắm và gia vị vào nêm nếm cho vừa miệng.",
        timerMinutes: 15,
        image: "figma:asset/0069f40b2158ee4bc7de727102b507ceca4f5d2a.png",
      },
      {
        id: 4,
        title: "Kho thịt",
        shortDesc: "Thêm nước dừa, cho trứng vào và cho nhỏ lửa từ 45 - 60p",
        detail:
          "Đổ nước dừa tươi vào nồi thịt đã xào, lượng nước vừa xâm xấp mặt thịt. Đun sôi với lửa lớn rồi hớt bọt.\n\nCho trứng vịt đã luộc chín và bóc vỏ vào nồi. Giảm lửa xuống nhỏ và kho trong 45-60 phút cho đến khi thịt mềm và nước sốt sánh lại.\n\nThỉnh thoảng lật thịt và trứng để ngấm đều gia vị.",
        timerMinutes: 45,
        image: "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png",
      },
      {
        id: 5,
        title: "Nêm nếm và hoàn thành",
        shortDesc: "Nêm nếm lại gia vị, kho đến khi thịt mềm và sánh lại thì tắt bếp",
        detail:
          "Kiểm tra độ mềm của thịt và độ sánh của nước sốt. Nêm nếm lại gia vị cho vừa miệng.\n\nNếu nước sốt còn loãng, tăng lửa lên vừa và kho thêm 10-15 phút.\n\nKhi thịt đã mềm, nước sốt sánh và có màu nâu bóng đẹp thì tắt bếp. Bày ra đĩa, trang trí thêm tiêu xay và ăn kèm cơm trắng nóng.",
        timerMinutes: 10,
        image: "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png",
      },
    ],
  },
  {
    id: "nem-ran",
    name: "Nem rán",
    author: "Chef Trần Thị B",
    time: "45 phút",
    difficulty: "Dễ",
    rating: 4.6,
    calories: 320.5,
    likes: 180,
    comments: 35,
    listImage: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
    detailImage: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
    cookingImage: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
    description:
      "Nem rán là món ăn truyền thống, giòn rụm bên ngoài và nhân thơm ngon bên trong. Món ăn không thể thiếu trong các dịp lễ tết của người Việt.",
    servings: 4,
    ingredients: [
      { name: "Thịt lợn xay", amount: "300g" },
      { name: "Miến dong", amount: "50g" },
      { name: "Mộc nhĩ khô", amount: "20g" },
      { name: "Cà rốt", amount: "1 củ" },
      { name: "Hành tây", amount: "1/2 củ" },
      { name: "Bánh tráng nem", amount: "20 cái" },
      { name: "Nước mắm", amount: "2 muỗng canh" },
    ],
    nutrition: [
      { label: "Calories", value: "320.5 kcal" },
      { label: "Protein", value: "18g" },
      { label: "Chất béo", value: "20g" },
      { label: "Carbs", value: "25g" },
      { label: "Natri", value: "650mg" },
    ],
    steps: [
      {
        id: 1,
        title: "Chuẩn bị nhân",
        shortDesc: "Ngâm miến và mộc nhĩ, rồi chuẩn bị nhân thịt",
        detail:
          "Ngâm miến và mộc nhĩ trong nước ấm khoảng 15 phút cho nở mềm. Vớt ra, cắt nhỏ miến và mộc nhĩ.\n\nCà rốt gọt vỏ, nạo sợi hoặc băm nhỏ. Hành tây bóc vỏ, thái hạt lựu nhỏ.\n\nTrộn thịt xay, miến, mộc nhĩ, cà rốt, hành tây vào một tô lớn. Nêm nước mắm, tiêu, muối vừa miệng và trộn đều.",
        timerMinutes: 15,
        image: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
      },
      {
        id: 2,
        title: "Cuốn nem",
        shortDesc: "Trải bánh tráng, cho nhân vào và cuốn chặt tay",
        detail:
          "Trải bánh tráng nem ra mặt phẳng sạch. Cho khoảng 1-2 thìa nhân vào một đầu của bánh tráng.\n\nGấp hai bên bánh tráng vào, rồi cuốn chặt tay từ đầu có nhân. Lặp lại cho đến hết nhân.",
        timerMinutes: 20,
        image: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
      },
      {
        id: 3,
        title: "Chiên nem",
        shortDesc: "Chiên vàng đều trong dầu nóng",
        detail:
          "Bắc chảo lên bếp, đổ dầu ăn ngập chảo khoảng 3-4cm và đun nóng ở lửa vừa (khoảng 170°C).\n\nCho nem vào chiên, thỉnh thoảng lật để chiên vàng đều. Chiên khoảng 8-10 phút đến khi nem vàng giòn.\n\nVớt nem ra, để lên giấy thấm dầu.",
        timerMinutes: 10,
        image: "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png",
      },
    ],
  },
];

export const getRecipeById = (id: string): Recipe | undefined =>
  recipes.find((r) => r.id === id);
