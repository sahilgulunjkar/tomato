import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToMongoDB, disconnectFromMongoDB } from '../config/connection.js';
import { isCloudinaryConfigured, uploadFileToCloudinary } from '../config/cloudinary.js';
import foodModel from '../models/food.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const uploadsDir = path.resolve(__dirname, '../uploads');

async function migrate() {
    if (!isCloudinaryConfigured()) {
        console.error('Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env first.');
        process.exit(1);
    }

    await connectToMongoDB();
    const foods = await foodModel.find({});
    let migrated = 0;
    let skipped = 0;
    let missing = 0;

    for (const food of foods) {
        if (!food.image || food.image.startsWith('http')) {
            skipped += 1;
            continue;
        }

        const localPath = path.join(uploadsDir, path.basename(food.image));
        if (!fs.existsSync(localPath)) {
            console.warn(`Missing local file for "${food.name}": ${localPath}`);
            missing += 1;
            continue;
        }

        const uploaded = await uploadFileToCloudinary(localPath);
        food.image = uploaded.url;
        await food.save();
        migrated += 1;
        console.log(`Migrated "${food.name}" -> ${uploaded.url}`);
    }

    console.log(`Done. Migrated: ${migrated}, Skipped (already URL): ${skipped}, Missing file: ${missing}`);
    await disconnectFromMongoDB();
}

migrate().catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
});
