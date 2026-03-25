import {v2 as cloudinary} from "cloudinary";
import {ENV, env} from "./env.js";

cloudinary.config({
    cloud_name:ENV.CLOUDINARY_CLOUD_NAME,
    appi_key:ENV.CLOUDINARY_API_KEY,
    api_secret:ENV.CLOUDINARY_API_SECRET,
})

export default cloudinary;