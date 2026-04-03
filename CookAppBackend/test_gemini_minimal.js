const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI('AIzaSyDYWAsGEt8fIjR3SJAKj9gW-4uiNETkTXw');

async function test() {
    try {
        console.log('Testing new key...');
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        const result = await model.generateContent('Nói "xin chào" bằng tiếng Việt, trả lời ngắn gọn');
        console.log('SUCCESS:', result.response.text());
    } catch (e) {
        console.log('ERROR STATUS:', e.status);
        console.log('ERROR MSG:', e.message);
    }
}
test();
