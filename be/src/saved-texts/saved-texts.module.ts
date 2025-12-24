import { Module } from "@nestjs/common";
import { SavedTextsController } from "./saved-texts.controller";
import { SavedTextsService } from "./saved-texts.service";

@Module({
  controllers: [SavedTextsController],
  providers: [SavedTextsService],
})
export class SavedTextsModule {}
