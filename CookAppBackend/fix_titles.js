require('dotenv').config();
const { RecipeStep } = require('./models');

(async () => {
    try {
        const u = async (r, s, t, i) => await RecipeStep.update({title: t, instruction: i}, {where: {recipe_id: r, step_number: s}});
        await u(2, 1, 'Sơ chế đậu phụ', 'Sử dụng khoảng 5 miếng đậu phụ trắng (600g). Cắt mỗi miếng làm 4 phần đều nhau. Khứa sâu khoảng 1/2 độ dày miếng đậu theo hình chữ X để khi kho đậu sẽ bừng đẹp và thấm vị.');
        await u(2, 2, 'Chuẩn bị rau củ và gia vị', 'Cà chua (4 trái, 300g) xắt nhỏ, nên chọn cà chua chín đỏ để món ăn có màu đẹp. Hành lá, ngò rí, ớt xắt nhỏ. Hành tím, tỏi mỗi loại khoảng 10g, đem xay hoặc băm nhỏ.');
        await u(2, 3, 'Chiên đậu phụ', 'Làm nóng chảo và cho dầu vào đun sôi. Chiên đậu ở lửa vừa cho đến khi vàng đều các mặt. Sau đó vớt ra để ráo dầu.');
        await u(2, 4, 'Làm nước sốt cà chua', 'Chắt bớt dầu trong chảo, chỉ chừa lại khoảng 3 muỗng canh. Phi thơm hành tím và tỏi băm. Cho cà chua vào xào đều. Nêm gia vị: 1 muỗng canh đường, 1 muỗng cà phê hạt nêm, 1/2 muỗng muối, 2 muỗng canh nước mắm, 1 muỗng canh tương ớt và 1 muỗng canh nước màu đường.');
        await u(2, 5, 'Rim đậu phụ với sốt', 'Cho thêm 1.5 chén nước lọc (khoảng 400ml) vào chảo sốt, đun sôi. Cho đậu phụ đã chiên vào, rim (kho) ở lửa vừa trong khoảng 10 phút. Thỉnh thoảng dùng muỗng múc nước sốt rưới lên mặt đậu để đậu thấm đều hơn.');
        await u(2, 6, 'Hoàn thiện món ăn', 'Khi nước sốt đã sệt lại, cho hành lá, ngò rí và ớt xắt lên trên. Rắc thêm một chút tiêu xay cho thơm nồng. Miếng đậu hoàn thiện phải mềm béo, vị mặn ngọt hài hòa, ăn cùng cơm nóng là tuyệt nhất.');

        await u(3, 1, 'Sơ chế và trụng xương, thịt', 'Rửa sạch xương bò và các loại thịt (nạm, bắp). Cho vào nồi nước sôi có gừng và muối để trụng sơ, loại bỏ hết bọt bẩn và mùi hôi. Sau đó vớt ra, rửa lại với nước lạnh cho thật sạch.');
        await u(3, 2, 'Nấu nước dùng (hầm xương & thịt)', 'Cho xương và thịt đã sạch vào nồi nước mới. Thêm sả đập dập, hành tây và gừng (đã nướng thơm) vào nồi để tạo mùi hương đặc trưng cho bún bò Huế. Hầm ở lửa vừa để thịt chín mềm và xương tiết ra vị ngọt.');
        await u(3, 3, 'Làm sa tế ớt', 'Băm nhỏ sả, tỏi và ớt. Phi thơm hành tím, tỏi, sả trên chảo dầu, sau đó cho thêm ớt bột và dầu màu điều vào để tạo nên lớp váng dầu đỏ rực, cay nồng cho nồi nước lèo.');
        await u(3, 4, 'Nêm mắm ruốc và hoàn thiện nước dùng', 'Hòa mắm ruốc với nước lạnh, đun sôi rồi lọc lấy phần nước trong. Cho nước mắm ruốc đã lọc và phần sa tế vào nồi nước dùng. Nêm nếm thêm muối, đường phèn, hạt nêm cho vừa vị đậm đà kiểu Huế.');
        await u(3, 5, 'Trình bày và thưởng thức', 'Thịt bắp và nạm sau khi chín mềm thì vớt ra, để nguội rồi thái lát mỏng. Sắp bún vào tô, xếp thịt, chả, hành ngò lên trên rồi chan nước lèo nóng hổi. Ăn kèm rau sống, bắp chuối và giá đỗ.');

        console.log('✅ Success updating titles and instructions');
        process.exit(0);
    } catch(e) { console.error(e); process.exit(1); }
})();
