require('dotenv').config();
const { Sequelize, Op } = require('sequelize');
const { Recipe, RecipeStep } = require('./models');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { GoogleAIFileManager } = require('@google/generative-ai/server');
const fs = require('fs');
const path = require('path');

async function processAll() {
    try {
        console.log("Starting Auto-Sync Process for all recipes...");
        const fileManager = new GoogleAIFileManager(process.env.GEMINI_API_KEY);
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const recipes = await Recipe.findAll({ order: [['id', 'ASC']] });
        console.log(`Found ${recipes.length} recipes.`);

        for (const recipe of recipes) {
            console.log(`\n================================`);
            console.log(`Processing Recipe ${recipe.id}: ${recipe.title}`);
            const steps = await RecipeStep.findAll({
                where: { recipe_id: recipe.id },
                order: [['step_number', 'ASC']]
            });

            if (steps.length === 0) {
                console.log("-> No steps found. Skipping.");
                continue;
            }

            let videoUrl = recipe.video_url;
            if (!videoUrl || !(videoUrl.includes('/videos/') && videoUrl.endsWith('.mp4'))) {
                console.log("-> No local mp4 video found. Skipping.");
                continue;
            }

            const fileName = videoUrl.split('/videos/').pop();
            const localPath = path.join(__dirname, 'public/videos/', fileName);

            if (!fs.existsSync(localPath)) {
                console.log("-> Video file not found physically:", localPath);
                continue;
            }

            try {
                console.log(`-> Uploading ${fileName} (${fs.statSync(localPath).size} bytes)`);
                const uploadResult = await fileManager.uploadFile(localPath, {
                    mimeType: 'video/mp4',
                    displayName: recipe.title,
                });
                
                let fileInfo = await fileManager.getFile(uploadResult.file.name);
                while (fileInfo.state === 'PROCESSING') {
                    console.log('   Waiting 10s for Gemini video processing...');
                    await new Promise(r => setTimeout(r, 10000));
                    try {
                        fileInfo = await fileManager.getFile(uploadResult.file.name);
                    } catch (pollErr) {
                        console.error("   API Error during polling, waiting 15s to retry...");
                        await new Promise(r => setTimeout(r, 15000));
                        fileInfo = { state: 'PROCESSING' };
                    }
                }

                if (fileInfo.state === 'FAILED') {
                    console.log("-> Video processing FAILED on Gemini.");
                    continue;
                }

                console.log('-> Video READY. Generating temporal mapping...');
                const stepDataForPrompt = steps.map(s => ({ id: s.id, number: s.step_number, text: s.instruction }));
                const prompt = `You are a culinary temporal-sync agent. Analyze this video for the recipe "${recipe.title}". 
Map the following instructional steps to the EXACT second they begin in the video.
Steps:
${JSON.stringify(stepDataForPrompt, null, 2)}

Return purely a JSON array of objects without any markdown blocks. Format: [ { "id": number, "video_start_time": number } ]`;

                const result = await model.generateContent([
                    { fileData: { mimeType: uploadResult.file.mimeType, fileUri: uploadResult.file.uri } },
                    { text: prompt }
                ]);

                let responseText = result.response.text();
                responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
                const jsonResult = JSON.parse(responseText);

                for (const item of jsonResult) {
                    if (item.id && typeof item.video_start_time === 'number') {
                        await RecipeStep.update(
                            { video_start_time: item.video_start_time },
                            { where: { id: item.id, recipe_id: recipe.id } }
                        );
                    }
                }
                console.log("-> Successfully synced steps:");
                console.log(jsonResult);

                // Cleanup
                await fileManager.deleteFile(uploadResult.file.name);
            } catch (err) {
                console.error("-> Error processing recipe", recipe.id, err.message);
            }
        }
        console.log("\n✅ All recipes processed!");
        process.exit(0);
    } catch (e) {
        console.error("Critical Error:", e);
        process.exit(1);
    }
}
processAll();
