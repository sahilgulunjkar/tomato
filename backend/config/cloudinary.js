import { v2 as cloudinary } from 'cloudinary';

export function isCloudinaryConfigured() {
    return Boolean(
        process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET
    );
}

function ensureConfigured() {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
        api_key: process.env.CLOUDINARY_API_KEY.trim(),
        api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
    });
}

export async function uploadBufferToCloudinary(buffer, folder = 'tomato-food-delivery') {
    ensureConfigured();

    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder, resource_type: 'image' },
            (error, result) => {
                if (error) return reject(error);
                resolve({ url: result.secure_url, publicId: result.public_id });
            }
        );
        stream.end(buffer);
    });
}

export async function uploadFileToCloudinary(filePath, folder = 'tomato-food-delivery') {
    ensureConfigured();
    const result = await cloudinary.uploader.upload(filePath, {
        folder,
        resource_type: 'image',
    });
    return { url: result.secure_url, publicId: result.public_id };
}

export async function deleteFromCloudinaryByUrl(imageUrl) {
    if (!isCloudinaryConfigured() || !imageUrl || !imageUrl.includes('res.cloudinary.com')) {
        return;
    }

    const match = imageUrl.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+(?:\?.*)?$/);
    if (!match || !match[1]) {
        return;
    }

    ensureConfigured();
    await cloudinary.uploader.destroy(match[1]);
}
