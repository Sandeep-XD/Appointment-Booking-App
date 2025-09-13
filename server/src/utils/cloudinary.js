import { v2 as cloudinary } from "cloudinary";
import { error } from "console";
import fs from "fs";

// Configuration
const cloudinaryConfig = cloudinary.config({
  cloud_name: 'djqld3sbu',
  api_key: '194124491272813',
  api_secret: 'uUs9kQRU_icXQsCTlNfpw5iuf7k',
});
    
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    // console.log("localFilePath", localFilePath);
    const response = await cloudinary.uploader.upload(localFilePath
        , {
            resource_type: "auto",
            folder: "Appointments",
            }
        ).catch(
            (error) => {
                console.log("error is occured",error);
                // fs.unlinkSync(localFilePath); //remove the locally saved file as the upload operation got failed
                throw error.message;
                
            }
        )
    console.log("file is uploaded in cloudinary", response.url);
    return response;
  } catch (error) {
    fs.unlinkSync(localFilePath); //remove the locally saved file as the upload operation got failed
    throw error;
}
};
export { uploadOnCloudinary };
