import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class FileSizeValidator implements PipeTransform {
  private readonly maxSize = 1024 * 1024; // 1mb

  transform(file: Express.Multer.File, metadata: ArgumentMetadata): any {
    if (!file) {
      throw new BadRequestException('input file');
    }

    if (file.size > this.maxSize) {
      throw new BadRequestException('file size exceeds max size');
    }

    return file;
  }
}
