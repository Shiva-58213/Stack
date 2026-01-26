import multer from 'multer'

// Use diskStorage with no options to save to the OS default temp directory
const storage = multer.diskStorage({})

const upload = multer({storage})

export const uploadMiddleware = upload;