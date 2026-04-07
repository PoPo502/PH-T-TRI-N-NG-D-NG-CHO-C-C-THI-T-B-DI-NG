const { Recipe } = require('./models');

const videoMap = {
    1: 'http://10.0.2.2:3000/videos/ga_xao_xa_ot.mp4',
    2: 'http://10.0.2.2:3000/videos/dau_phu_sot_ca_chua.mp4',
    3: 'http://10.0.2.2:3000/videos/bun_bo_hue.mp4',
    4: 'http://10.0.2.2:3000/videos/pho_bo_truyen_thong.mp4',
    5: 'http://10.0.2.2:3000/videos/banh_mi_trung_op_la.mp4',
    6: 'http://10.0.2.2:3000/videos/canh_rau_nau_thit_heo.mp4',
    7: 'http://10.0.2.2:3000/videos/com_rang_dua_bo.mp4',
    8: 'http://10.0.2.2:3000/videos/tom_xao_bong_cai.mp4',
    9: 'http://10.0.2.2:3000/videos/sup_bi_do_kem.mp4',
    10: 'http://10.0.2.2:3000/videos/goi_cuon_tom_thit.mp4',
    11: 'http://10.0.2.2:3000/videos/cha_gio.mp4',
    12: 'http://10.0.2.2:3000/videos/banh_flan.mp4'
};

async function run() {
    for (let id = 1; id <= 12; id++) {
        await Recipe.update({ video_url: videoMap[id] }, { where: { id: id } });
    }
    console.log("Updated video URLs!");
    process.exit(0);
}
run();
