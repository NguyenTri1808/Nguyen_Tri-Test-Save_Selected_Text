import { Body, Controller, Get, Post } from "@nestjs/common";
import { SavedTextsService } from "./saved-texts.service";
import { CreateSavedTextDto } from "./dto/create-saved-text.dto";

@Controller("saved-texts")
export class SavedTextsController {
  constructor(private readonly savedTextsService: SavedTextsService) {}

  @Post()
  create(@Body() dto: CreateSavedTextDto) {
    return this.savedTextsService.create(dto);
  }

  @Get()
  findAll() {
    return this.savedTextsService.findAll();
  }
}
