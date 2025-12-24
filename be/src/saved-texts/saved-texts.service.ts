import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateSavedTextDto } from "./dto/create-saved-text.dto";

@Injectable()
export class SavedTextsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateSavedTextDto) {
    return this.prisma.savedText.create({
      data: {
        text: dto.text,
        url: dto.url,
      },
    });
  }

  findAll() {
    return this.prisma.savedText.findMany({
      orderBy: { createdAt: "desc" },
    });
  }
}
