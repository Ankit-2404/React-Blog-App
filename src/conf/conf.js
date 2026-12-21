// We created  this file because environment variable aasani se load ho jaye har jagah inta import.meta.env.VITE_APPWRITE_ENDPOINT_URL lamba-lamba na likhna pade

const conf = {
    appwriteUrl : String(import.meta.env.VITE_APPWRITE_ENDPOINT_URL),
    appwriteProjectId : String(import.meta.env.VITE_PROJECT_ID),
    appwriteDatabaseId : String(import.meta.env.VITE_DATABASE_ID),
    appwriteBucketId : String(import.meta.env.VITE_BUCKET_ID),
    appwriteCollectionId : String(import.meta.env.VITE_COLLECTION_ID)
}


export default conf