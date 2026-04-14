import { IsNotEmpty, MaxLength } from 'class-validator';

export class CreateMoodDto {
  @IsNotEmpty()
  @MaxLength(50)
  mood!: string;

  @IsNotEmpty()
  @MaxLength(280)
  note!: string;
}
