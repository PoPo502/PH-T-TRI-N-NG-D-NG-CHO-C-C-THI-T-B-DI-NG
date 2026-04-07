require('dotenv').config();
const { GoogleAIFileManager } = require('@google/generative-ai/server');
async function test() {
    try {
        const fileManager = new GoogleAIFileManager(process.env.GEMINI_API_KEY);
        console.log("Uploading small dummy file...");
        const fs = require('fs');
        fs.writeFileSync('dummy.txt', 'This is a test');
        const upload = await fileManager.uploadFile('dummy.txt', { mimeType: 'text/plain', displayName: 'dummy' });
        console.log("Upload name:", upload.file.name);
        
        const fileInfo = await fileManager.getFile(upload.file.name);
        console.log("File Info State:", fileInfo.state);
        
        await fileManager.deleteFile(upload.file.name);
        console.log("Deleted");
    } catch (e) {
        console.error(e);
    }
}
test();
