/**
 * add_videos.js
 * - Thêm cột video_url và video_thumbnail_url vào bảng Recipes (nếu chưa có)
 * - Gán YouTube video phù hợp cho từng công thức (12 món)
 */

const { Sequelize } = require('sequelize');
const path = require('path');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: false
});

// Map: recipe_id → { video_url, video_thumbnail_url }
// Video YouTube thật về các món ăn Việt Nam
const VIDEO_MAP = {
  1:  { // Gà xào sả ớt
    video_url: 'https://www.youtube.com/watch?v=3T9-8dlDkQc',
    video_thumbnail_url: 'https://img.youtube.com/vi/3T9-8dlDkQc/hqdefault.jpg'
  },
  2:  { // Đậu phụ sốt cà chua
    video_url: 'https://www.youtube.com/watch?v=Kx3KQ7EVSJI',
    video_thumbnail_url: 'https://img.youtube.com/vi/Kx3KQ7EVSJI/hqdefault.jpg'
  },
  3:  { // Bún bò Huế
    video_url: 'https://www.youtube.com/watch?v=wBt2hJFmCec',
    video_thumbnail_url: 'https://img.youtube.com/vi/wBt2hJFmCec/hqdefault.jpg'
  },
  4:  { // Phở Bò truyền thống
    video_url: 'https://www.youtube.com/watch?v=kil3-jCsmvU',
    video_thumbnail_url: 'https://img.youtube.com/vi/kil3-jCsmvU/hqdefault.jpg'
  },
  5:  { // Bánh mì trứng ốp la
    video_url: 'https://www.youtube.com/watch?v=AkhY9vhH-q4',
    video_thumbnail_url: 'https://img.youtube.com/vi/AkhY9vhH-q4/hqdefault.jpg'
  },
  6:  { // Canh rau cải nấu thịt heo
    video_url: 'https://www.youtube.com/watch?v=0etANNBnfqk',
    video_thumbnail_url: 'https://img.youtube.com/vi/0etANNBnfqk/hqdefault.jpg'
  },
  7:  { // Cơm rang dưa bò
    video_url: 'https://www.youtube.com/watch?v=I0UGWwUlGug',
    video_thumbnail_url: 'https://img.youtube.com/vi/I0UGWwUlGug/hqdefault.jpg'
  },
  8:  { // Tôm xào bông cải
    video_url: 'https://www.youtube.com/watch?v=OixYSGgJbN4',
    video_thumbnail_url: 'https://img.youtube.com/vi/OixYSGgJbN4/hqdefault.jpg'
  },
  9:  { // Súp bí đỏ kem
    video_url: 'https://www.youtube.com/watch?v=fR68tNr3-kE',
    video_thumbnail_url: 'https://img.youtube.com/vi/fR68tNr3-kE/hqdefault.jpg'
  },
  10: { // Gỏi cuốn tôm thịt
    video_url: 'https://www.youtube.com/watch?v=UpBGMes7kco',
    video_thumbnail_url: 'https://img.youtube.com/vi/UpBGMes7kco/hqdefault.jpg'
  },
  11: { // Chả giò (Nem rán)
    video_url: 'https://www.youtube.com/watch?v=n-2qXKZO2g4',
    video_thumbnail_url: 'https://img.youtube.com/vi/n-2qXKZO2g4/hqdefault.jpg'
  },
  12: { // Bánh flan caramel
    video_url: 'https://www.youtube.com/watch?v=FMO9cV_9VCQ',
    video_thumbnail_url: 'https://img.youtube.com/vi/FMO9cV_9VCQ/hqdefault.jpg'
  }
};

async function main() {
  await db.authenticate();
  console.log('✅ Kết nối database thành công');

  // 1. Thêm cột video_url nếu chưa có
  const [cols] = await db.query("PRAGMA table_info(Recipes)");
  const colNames = cols.map(c => c.name);

  if (!colNames.includes('video_url')) {
    await db.query("ALTER TABLE Recipes ADD COLUMN video_url TEXT");
    console.log('✅ Đã thêm cột video_url');
  } else {
    console.log('ℹ️  Cột video_url đã tồn tại');
  }

  if (!colNames.includes('video_thumbnail_url')) {
    await db.query("ALTER TABLE Recipes ADD COLUMN video_thumbnail_url TEXT");
    console.log('✅ Đã thêm cột video_thumbnail_url');
  } else {
    console.log('ℹ️  Cột video_thumbnail_url đã tồn tại');
  }

  // 2. Cập nhật video cho từng recipe
  console.log('\n🎬 Đang cập nhật video cho các công thức...\n');
  for (const [id, data] of Object.entries(VIDEO_MAP)) {
    await db.query(
      "UPDATE Recipes SET video_url = ?, video_thumbnail_url = ? WHERE id = ?",
      { replacements: [data.video_url, data.video_thumbnail_url, parseInt(id)] }
    );
    console.log(`  ✔ ID ${id}: ${data.video_url}`);
  }

  // 3. Xác nhận kết quả
  const [results] = await db.query("SELECT id, title, video_url FROM Recipes ORDER BY id");
  console.log('\n=== KẾT QUẢ ===');
  results.forEach(r => {
    const status = r.video_url ? '✅' : '❌';
    console.log(`${status} ID ${r.id}: ${r.title}`);
  });

  console.log('\n🎉 Hoàn tất! Khởi động lại server để áp dụng thay đổi.');
  process.exit(0);
}

main().catch(e => {
  console.error('❌ Lỗi:', e.message);
  process.exit(1);
});
