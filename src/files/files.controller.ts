import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FilesService } from './files.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerOptions } from './config/file.config';
import { FileSizeValidator } from './validation/fileSize.validator';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', multerOptions))
  uploadFile(@UploadedFile(new FileSizeValidator()) file: Express.Multer.File) {
    return this.filesService.saveFile(file);
  }
}
