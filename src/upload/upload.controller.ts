// upload/upload.controller.ts
import { BadRequestException, Controller, Post, Req } from '@nestjs/common';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import type { FastifyRequest } from 'fastify';

@Controller('upload')
export class UploadController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @Post()
  async uploadFile(@Req() req: FastifyRequest) {
    const file = await req.file();

    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const buffer = await file.toBuffer();
    const result = await this.cloudinaryService.uploadBuffer(buffer);
    // console.log(result);

    return {
      message: 'File uploaded successfully',
      url: result.secure_url,
    };
  }
}
