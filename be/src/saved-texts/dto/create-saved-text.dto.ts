import { IsNotEmpty, IsString, IsUrl } from "class-validator";

export class CreateSavedTextDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsString()
  @IsNotEmpty()
  url: string; // nếu muốn strict URL thì đổi thành @IsUrl()
}
