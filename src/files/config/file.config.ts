import { memoryStorage } from 'multer';
// import { extname } from 'path';
// import e from 'express';

export const multerOptions = {
  // storage: diskStorage({
  //   destination: './uploads',
  //   filename(
  //     req: e.Request,
  //     file: Express.Multer.File,
  //     callback: (error: Error | null, filename: string) => void,
  //   ) {
  //     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
  //     const ext = extname(file.originalname);
  //     callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  //   },
  // }),
  storage: memoryStorage(),
};
