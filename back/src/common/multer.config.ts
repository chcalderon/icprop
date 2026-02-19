import { diskStorage } from 'multer';

export const multerOptions = {
  limits: { fileSize: 5 * 1024 * 1024 }, // Tamaño máximo: 5 MB
  fileFilter: (req, file, cb) => {
    // Validar tipos de archivo permitidos
    if (file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
      cb(null, true); // Acepta el archivo
    } else {
      cb(new Error('Formato de archivo no válido'), false); // Rechaza el archivo
    }
  },
  storage: diskStorage({
    destination: './uploads', // Carpeta donde guardar temporalmente
    filename: (req, file, cb) => {
      // Renombrar el archivo
      const uniqueName = `${Date.now()}-${file.originalname}`;
      cb(null, uniqueName);
    },
  }),
};
