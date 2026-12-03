import ImageKit from "@imagekit/nodejs";
// Reuse one ImageKit client for uploads
let imageKitClient;
// create the client only when an upload is requested;
function getImageKitClient(){
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    //Fail clearly if the private key is missing from Backend/ .env
    if(!privateKey){
        throw new Error("ImageKit_PRIVATE_KEY is not set in environment")
    }
    imageKitClient ??= new ImageKit({privateKey});
    return imageKitClient;
}
// upload a file buffer and return the URL the product model stores
export async function uploadFile({buffer,fileName,folder = "snitch"}){
    const client = getImageKitClient();
    const uploadedFile = await client.files.upload({
        file:await ImageKit.toFile(buffer),
        fileName,
        folder,
    });
    // Reject an incomplete upload response instead of saving an empty image url;
    if(!uploadedFile.url){
        throw new Error("Image upload did not return url");
    }
    return {url:uploadedFile.url};
}
