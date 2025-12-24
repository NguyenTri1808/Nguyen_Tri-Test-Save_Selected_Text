import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { SavedTextsModule } from "./saved-texts/saved-texts.module";

@Module({
  imports: [PrismaModule, SavedTextsModule],
})
export class AppModule {}
