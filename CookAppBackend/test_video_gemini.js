// h:\MB\CookAppBackend\test_video_gemini.js
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { GoogleAIFileManager } = require('@google/generative-ai/server');
const fs = require('fs');

async function test() {
    try {
        const fileManager = new GoogleAIFileManager(process.env.GEMINI_API_KEY);
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        
        console.log("Uploading video...");
        const uploadResult = await fileManager.uploadFile('public/videos/ga_xao_xa_ot.mp4', {
            mimeType: 'video/mp4',
            displayName: 'Gà xào sả ớt',
        });
        
        console.log("Uploaded! URI:", uploadResult.file.uri);
        
        // Wait for processing
        let fileInfo = await fileManager.getFile(uploadResult.file.name);
        while (fileInfo.state === 'PROCESSING') {
            console.log('Waiting for video processing...');
            await new Promise(r => setTimeout(r, 2000));
            fileInfo = await fileManager.getFile(uploadResult.file.name);
        }
        
        if (fileInfo.state === 'FAILED') throw new Error('Video processing failed');
        console.log('Video Ready!');

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        
        const steps = [
            { id: 1, text: "Rửa sạch thịt gà, chặt miếng vừa ăn và để ráo nước." },
            { id: 2, text: "Ướp gà cùng sả băm, ớt, muối, nước mắm và 1 muỗng đường. Để ngấm 15 phút." },
            { id: 3, text: "Bắc chảo lên bếp, đổ dầu ăn, phi tỏi vàng thơm." },
            { id: 4, text: "Xào gà trên lửa lớn khoảng 5 phút đến khi chín vàng đều." },
            { id: 5, text: "Thêm sả cây đập dập vào xào cùng." },
            { id: 6, text: "Nêm gia vị vừa miệng, tắt bếp, trang trí lá chanh và ớt." }
        ];

        const prompt = `You are a culinary temporal-sync agent. Analyze this video and map the following steps to the exact second they begin.
Steps:
${JSON.stringify(steps, null, 2)}

Return a JSON array of objects with format { "step_id": number, "video_start_time": number }. Return purely JSON without any markdown formatting block.`;

        console.log("Generating content...");
        const result = await model.generateContent([
            { fileData: { mimeType: uploadResult.file.mimeType, fileUri: uploadResult.file.uri } },
            { text: prompt }
        ]);

        console.log("Result:");
        console.log(result.response.text());
        
        // Cleanup
        await fileManager.deleteFile(uploadResult.file.name);
        console.log("Deleted file.");

    } catch (e) {
        console.error("Error:", e);
    }
}
test();
