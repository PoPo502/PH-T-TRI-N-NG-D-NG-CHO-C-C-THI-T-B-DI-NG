const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database.sqlite');

const stepsData = [
  {
    step_number: 1,
    title: 'Sơ chế và chần thịt gà',
    instruction: 'Thịt gà (khoảng 700g đã lọc xương) đem rửa sạch.\n\nChần thịt gà qua nước sôi trong khoảng 20 giây để định hình miếng da gà, giúp việc thái sau đó dễ dàng và đẹp mắt hơn.',
    video_start_time: 37
  },
  {
    step_number: 2,
    title: 'Thái thịt gà',
    instruction: 'Thái thịt gà thành từng miếng mỏng vừa ăn.',
    video_start_time: 53
  },
  {
    step_number: 3,
    title: 'Ướp gia vị',
    instruction: 'Ướp thịt gà trong khoảng 10 - 15 phút với các gia vị sau:\n- 1 thìa canh nước mắm.\n- 1 thìa canh dầu hào.\n- 1/2 thìa đường.\n- Một chút hạt tiêu xay.\n- 1 thìa canh dầu ăn (để thịt không bị khô).',
    video_start_time: 63
  },
  {
    step_number: 4,
    title: 'Sơ chế các nguyên liệu phụ',
    instruction: 'Sả: Phần gốc đập dập, băm nhỏ; phần giữa thái lát mỏng.\n\nTỏi & Ớt cay: Băm nhỏ (lượng ớt tùy thuộc độ ăn cay của bạn).\n\nỚt xanh & Ớt đỏ: Thái sợi mỏng để tạo màu sắc và độ tươi.',
    video_start_time: 98
  },
  {
    step_number: 5,
    title: 'Xào săn thịt gà',
    instruction: 'Cho một ít dầu ăn vào chảo, để dầu nóng rồi cho thịt gà vào xào.\n\nĐể thịt gà ra nước tự nhiên và săn lại. Tiếp tục đảo cho đến khi phần nước cạn và thịt gà cháy cạnh vàng đều, phần da tiết ra mỡ. Sau đó trút thịt ra đĩa riêng.',
    video_start_time: 126
  },
  {
    step_number: 6,
    title: 'Phi thơm gia vị',
    instruction: 'Sử dụng chính phần mỡ gà vừa tiết ra (chừa lại một lượng vừa đủ), cho hỗn hợp sả băm, tỏi và ớt băm vào phi thơm trong khoảng 30 giây.\n\nThêm một chút bột ngũ vị hương (chỉ một ít để không bị nồng) và phần sả thái lát vào đảo đều.',
    video_start_time: 169
  },
  {
    step_number: 7,
    title: 'Kết hợp và hoàn thiện',
    instruction: 'Cho thịt gà đã xào vào lại chảo, đảo nhanh tay trên lửa lớn trong khoảng 1 phút. Bạn có thể nêm nếm lại cho vừa miệng.\n\nCuối cùng, cho ớt thái sợi vào đảo thêm khoảng 15 giây rồi tắt bếp.',
    video_start_time: 199
  }
];

db.serialize(() => {
  // 1. Add column if not exists
  db.run("ALTER TABLE recipe_steps ADD COLUMN title TEXT", function(err) {
    if (err) {
      if (err.message.includes('duplicate column name')) {
        console.log("Column 'title' already exists.");
      } else {
        console.error("Error adding column:", err.message);
      }
    } else {
      console.log("Column 'title' added successfully.");
    }
  });

  // 2. Delete existing steps for recipe_id = 1
  db.run("DELETE FROM recipe_steps WHERE recipe_id = 1", function(err) {
    if (err) console.error(err.message);
    else console.log(`Deleted existing steps for recipe 1.`);
  });

  // 3. Insert new steps
  const stmt = db.prepare("INSERT INTO recipe_steps (recipe_id, step_number, title, instruction, timer_seconds, video_start_time) VALUES (?, ?, ?, ?, ?, ?)");
  
  stepsData.forEach(step => {
    stmt.run([1, step.step_number, step.title, step.instruction, 0, step.video_start_time]);
  });

  stmt.finalize(() => {
    console.log("Inserted new steps successfully!");
    db.close();
  });
});
